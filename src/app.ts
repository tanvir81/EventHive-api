import express, { type Request, type Response } from "express";
import errorHandler from "./middleware/error.middleware";
import { authRoute } from "./modules/auth/auth.route";

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "EventHive API is running",
    data: null,
  });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);

export default app;
