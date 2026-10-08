import { tryCatch } from "../middleware/TryCatch.js";
import { Chat } from "../models/chat.js";
import { Message } from "../models/message.js";
import { logger } from "../config/logger.js";
import { emitToUsers } from "../config/socketEvents.js";
import axios from "axios";
import { BadRequestError, UnauthorizedError, NotFoundError, ForbiddenError, ConflictError } from "../shared/errors/index.js";
export const createChat = tryCatch(async (req, res) => {
    const userId = req.user?._id;
    const { otherUserId } = req.body;
    if (!userId) {
        throw new UnauthorizedError("userId is required");
    }
    if (!otherUserId) {
        throw new BadRequestError("otherUserId is required");
    }
    const existingChat = await Chat.findOne({
        users: { $all: [userId, otherUserId], $size: 2 }
    });
    if (existingChat) {
        throw new ConflictError("Chat already exists");
    }
    const newChat = await Chat.create({ users: [userId, otherUserId] });
    res.status(201).json({
        message: "new chat created ",
        chatId: newChat._id
    });
});
export const getAllChats = tryCatch(async (req, res) => {
    const userId = req.user?._id;
    if (!userId) {
        throw new UnauthorizedError("userId is required");
    }
    const chats = await Chat.find({ users: userId }).sort({ updatedAt: -1 });
    const chatWithUserData = await Promise.all(chats.map(async (chat) => {
        const otherUserId = chat.users.find((id) => id.toString() !== userId.toString());
        const unseenCount = await Message.countDocuments({
            chatId: chat._id,
            sender: {
                $ne: userId
            },
            seen: false
        });
        if (!otherUserId) {
            logger.error("otherUserId not found for chat " + chat._id);
            return { user: null, chat: { ...chat.toObject(), unseenCount, latestMessage: chat.latestMessage || null } };
        }
        // const chatWithUserData=chats.map((chat)=>{
        //   return chat.users.find((id)=>id!==userId)
        // })
        try {
            const { data } = await axios.get(`${process.env.USER_SERVICE}/api/v1/user/${otherUserId}`);
            return {
                user: data.user,
                chat: {
                    ...chat.toObject(),
                    latestMessage: chat.latestMessage || null,
                    unseenCount,
                }
            };
        }
        catch (error) {
            logger.error(error, "some error occured");
            return {
                user: { _id: otherUserId,
                    name: "Unknown User"
                },
                chat: {
                    ...chat.toObject(),
                    latestMessage: chat.latestMessage || null,
                    unseenCount,
                }
            };
        }
    }));
    res.json({
        chats: chatWithUserData
    });
});
export const sendMessage = tryCatch(async (req, res) => {
    const senderId = req.user?._id;
    const { chatId, text } = req.body;
    const imageFile = req.file;
    if (!senderId) {
        throw new UnauthorizedError("Please login");
    }
    if (!chatId) {
        throw new BadRequestError("ChatId is required");
    }
    if (!text && !imageFile) {
        throw new BadRequestError("Either text or image is required");
    }
    const chat = await Chat.findById(chatId);
    if (!chat) {
        throw new NotFoundError("Chat");
    }
    const isUserInChat = chat.users.some((userId) => userId.toString() === senderId.toString());
    if (!isUserInChat) {
        throw new ForbiddenError("You are not a participant of this chat");
    }
    const otherUserId = chat.users.find((userId) => userId.toString() !== senderId.toString());
    if (!otherUserId) {
        throw new NotFoundError("Other user");
    }
    //socket setup
    let messageData = {
        chatId: chatId,
        sender: senderId,
        seen: false,
        seenAt: undefined
    };
    if (imageFile) {
        messageData.image = {
            url: imageFile.path,
            publicId: imageFile.filename
        };
        messageData.messageType = "image";
        messageData.text = text || "";
    }
    else {
        messageData.text = text;
        messageData.messageType = "text";
    }
    const message = new Message(messageData);
    const savedMessage = await message.save();
    const latestMessageText = imageFile ? "📷 Image" : text;
    await Chat.findByIdAndUpdate(chatId, {
        latestMessage: {
            text: latestMessageText,
            sender: senderId
        },
        updatedAt: new Date
    }, { new: true });
    const responseMessage = savedMessage.toObject();
    emitToUsers([senderId.toString(), otherUserId.toString()], "newMessage", responseMessage);
    //emits to socket 
    res.status(201).json({
        message: responseMessage,
        sender: senderId,
    });
});
export const getMessagesByChat = tryCatch(async (req, res) => {
    const userId = req.user?._id;
    const { chatId } = req.params;
    if (!chatId) {
        throw new BadRequestError("chatId is required");
    }
    if (!userId) {
        throw new UnauthorizedError("Please login");
    }
    const chat = await Chat.findById(chatId);
    if (!chat) {
        throw new NotFoundError("Chat");
    }
    const isUserInChat = chat.users.some((id) => userId.toString() === id.toString());
    if (!isUserInChat) {
        throw new ForbiddenError("You are not a participant of this chat");
    }
    const messagesToMarkSeen = await Message.find({
        chatId: chatId,
        sender: {
            $ne: userId
        },
        seen: false
    });
    const seenAt = new Date();
    await Message.updateMany({ chatId: chatId,
        sender: {
            $ne: userId
        },
        seen: false }, { seen: true,
        seenAt
    });
    const messages = await Message.find({ chatId }).sort({ createdAt: 1
    });
    const otherUserId = chat.users.find((id) => id.toString() !== userId.toString());
    if (!otherUserId) {
        res.status(400).json({ message: "no other user" });
        return;
    }
    if (messagesToMarkSeen.length > 0) {
        emitToUsers([otherUserId.toString()], "messagesSeen", {
            chatId,
            messageIds: messagesToMarkSeen.map((message) => message._id.toString()),
            seenAt,
        });
    }
    try {
        const { data } = await axios.get(`${process.env.USER_SERVICE}/api/v1/user/${otherUserId}`);
        const resolvedUser = data?.user ?? data;
        //socket work
        res.json({
            messages,
            user: resolvedUser,
        });
    }
    catch (error) {
        logger.error(error);
        res.json({
            messages,
            user: { _id: otherUserId, name: 'Unknown User' },
        });
    }
});
//# sourceMappingURL=chat.js.map