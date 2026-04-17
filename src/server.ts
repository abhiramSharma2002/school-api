import dotenv from "dotenv";
import app from "./app";
import pool from "./config/db";
import { logger } from "./utils/logger";

dotenv.config();

const PORT = process.env.PORT || 3000;


pool.getConnection()
  .then((connection) => {
    logger.info("DB Connected ");
    connection.release();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error("DB Connection Failed ", err);
  });