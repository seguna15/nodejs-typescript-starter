import app from "@/app/index";
import * as http from "http";
import "dotenv/config";
import { dbConnection } from "./config";
import { logger } from "@/utils";

dbConnection(process.env.MONGO_URL!);

const PORT: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;

const server = http.createServer(app);

function startServer() {
  server.on("error", (error: Error) => {
    logger.error(`Server startup error: ${error.message}`);
    process.exit(1);
  });

  server.listen(PORT, () =>
    logger.info(`post-service is running on port ${PORT}`)
  );
}

startServer();

//unhandled promise rejection
process.on("unhandledRejection", (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
});
