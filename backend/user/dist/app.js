import express from "express";
import "dotenv/config";
import userRouter from "./routes/user.js";
import cors from "cors";
import { globalfErrorHandler } from "./middleware/globalErrorHandler.js";
import { NotFoundError } from "./shared/errors/index.js";
export const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true, // ⬅️ zaroori hai cookies ke liye
}));
app.use(express.json());
app.use("/api/v1", userRouter);
app.use((req, res) => {
    throw new NotFoundError("route");
});
app.use(globalfErrorHandler);
//# sourceMappingURL=app.js.map