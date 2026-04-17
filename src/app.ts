import express from "express";
import cors from "cors";
import schoolRoutes from "./routes/school.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", schoolRoutes);

app.use(errorHandler);

export default app;