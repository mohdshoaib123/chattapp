import { JWT_SECRET } from "../config/env.js";
import jwt, {} from "jsonwebtoken";
import { logger } from "../config/logger.js";
export const isAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer')) {
            res.status(401).json({ message: "please login - No auth header" });
            return;
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            throw Error;
        }
        const decode = jwt.verify(token, JWT_SECRET);
        if (!decode || !decode.user) {
            res.status(401).json({ message: "invalid token" });
        }
        req.user = decode.user;
        next();
    }
    catch (error) {
        res.status(401).json({ message: "please login" });
    }
};
//# sourceMappingURL=isAuth.js.map