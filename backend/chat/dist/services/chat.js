import createCloudinaryStorage from "multer-storage-cloudinary";
import { BadRequestError } from "../shared/errors/index.js";
import { Chat } from "../models/chat.js";
export const chatService = {
    createChat: async (userId, otherUserId) => {
        if (!otherUserId) {
            throw new BadRequestError("otherUserId is required");
        }
        const existingChat = await Chat.findOne({
            users: { $all: [userId, otherUserId], $size: 2 }
        });
        if (existingChat) {
            res.json({ message: "chat already exist",
                chatId: existingChat._id
            });
            return;
        }
    }
};
//# sourceMappingURL=chat.js.map