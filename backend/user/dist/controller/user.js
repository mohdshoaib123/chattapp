import { client } from "../config/redis.js";
import { publishToQueue } from "../producer/user.producer.js";
import { User } from "../models/user.js";
import { generateToken } from "../utils/token.js";
import { tryCatch } from "../middleware/TryCatch.js";
import crypto from "crypto";
import { loginSchema, verifyOtpSchema } from "../schema/user.schema.js";
import { BadRequestError, ValidationError, UnauthorizedError } from "../shared/errors/index.js";
import { z } from "zod";
export const loginUser = tryCatch(async (req, res) => {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
        new ValidationError("validation failed", z.treeifyError(result.error).properties);
        return;
    }
    const { email } = req.body;
    const otp = crypto.randomInt(100000, 1000000).toString(); // Generate a 6-digit OTP
    const otpKey = `otp:${email}`;
    await client.set(otpKey, otp, { "EX": 5 * 60 }); // 5 minutes expiration
    const message = {
        to: email,
        subject: "Your OTP Code",
        text: `Your OTP code is ${otp}. It will expire in 5 minutes.`
    };
    await publishToQueue("send-otp", message);
    res.status(200).json({ message: "OTP sent successfully" });
});
export const verifyOtp = tryCatch(async (req, res, next) => {
    const result = verifyOtpSchema.safeParse(req.body);
    if (!result.success) {
        throw new ValidationError("validation failed", z.treeifyError(result.error).properties);
        return;
    }
    const { email, otp } = req.body;
    const otpKey = `otp:${email}`;
    const storedOtp = await client.get(otpKey);
    if (!email || !otp) {
        throw new BadRequestError("Email and OTP are required");
        return;
    }
    if (!storedOtp || storedOtp !== otp) {
        throw new BadRequestError("Invalid or expired OTP");
        return;
    }
    await client.del(otpKey); //Delete the OTP from redis after successful verification
    let user = await User.findOne({ email });
    if (!user) {
        const name = email.slice(0, 8);
        user = await User.create({ name, email });
    }
    const token = generateToken(user);
    res.status(200).json({ message: "OTP verified successfully ", token, user });
});
export const myProfile = tryCatch(async (req, res, next) => {
    const user = req.user;
    res.status(200).json({ "message": "user fetch successfully ",
        user
    });
});
export const updateUser = tryCatch(async (req, res) => {
    const user = await User.findById(req.user?._id);
    if (!user) {
        throw new UnauthorizedError("Please login");
    }
    const { name, avatar } = req.body ?? {};
    if (typeof name === 'string' && name.trim()) {
        user.name = name.trim();
    }
    if (typeof avatar === 'string') {
        user.avatar = avatar;
    }
    await user.save();
    const token = generateToken(user);
    res.status(200).json({
        message: "user update ",
        user,
        token
    });
});
export const getAllUsers = tryCatch(async (req, res) => {
    const users = await User.find({});
    res.status(200).json(users);
});
export const getUser = tryCatch(async (req, res) => {
    const user = await User.findById(req.params.id);
    res.status(200).json({
        user
    });
});
//# sourceMappingURL=user.js.map