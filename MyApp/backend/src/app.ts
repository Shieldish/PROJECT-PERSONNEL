import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import helmet from "helmet";
import { config, isProduction } from "./config";
import authRouter from "./routes/auth";
import filesRouter from "./routes/files";
import usersRouter from "./routes/users";

const app = express();

app.use(helmet());
app.use(cors({ origin: config.ALLOWED_ORIGINS.split(",") }));
app.use(express.json());

app.use("/auth", authRouter);
app.use("/users", usersRouter);
app.use("/files", filesRouter);

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({
    error: "Internal server error",
    ...(isProduction ? {} : { stack: err.stack }),
  });
});

export default app;
