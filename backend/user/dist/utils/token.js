import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
export const generateToken = (user) => {
    const token = jwt.sign({ user }, JWT_SECRET, { expiresIn: "7d" });
    return token;
};
//# sourceMappingURL=token.js.map