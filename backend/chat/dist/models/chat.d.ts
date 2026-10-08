import mongoose from "mongoose";
import type { IChat } from "../shared/types/index.js";
export declare const Chat: mongoose.Model<IChat, {}, {}, {}, mongoose.Document<unknown, {}, IChat, {}, mongoose.DefaultSchemaOptions> & IChat & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IChat>;
//# sourceMappingURL=chat.d.ts.map