import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    avatar: {
        type: String,
        default: ""
    }
}, { timestamps: true });
export const User = mongoose.model("User", userSchema);
//# sourceMappingURL=user.js.map