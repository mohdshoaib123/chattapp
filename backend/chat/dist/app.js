import express from "express";
import "dotenv/config";
import chatRoutes from "./routes/chat.js";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: "http://localhost:5173", // '*' nahi
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use("/api/v1", chatRoutes);
//# sourceMappingURL=app.js.map