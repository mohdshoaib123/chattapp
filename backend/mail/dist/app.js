import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
export const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true, // ⬅️ zaroori hai cookies ke liye
}));
dotenv.config();
app.use(express.json());
//# sourceMappingURL=app.js.map