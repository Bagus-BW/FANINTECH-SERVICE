import express, { type Application } from "express";
import path from "path";
import cors from "cors";
import { router } from "./routes";
import { errorMiddleware } from "./infra/middleware/error.middleware";
import { setupSwagger } from "./swagger";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Application = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "../public/uploads")));

app.use("/api", router);

setupSwagger(app);

app.use(errorMiddleware);

export { app };
