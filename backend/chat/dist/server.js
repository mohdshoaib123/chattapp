import { app } from "./app.js";
import { server } from "./config/socket.js";
import { connectDB } from "./config/database.js";
import { PORT } from "./config/env.js";
import { logger } from "./config/logger.js";
async function startServer() {
    try {
        await connectDB();
        server.listen(PORT, () => {
            logger.info(`server is listening on port ${PORT}`);
        });
    }
    catch (error) {
        logger.error(error, "❌ Error starting server:");
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map