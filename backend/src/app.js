import express from "express";
import cors from "cors";
import jobRouter from "./routes/jobs.routes.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use("/api/v1/jobs", jobRouter);

// error handler: sends errors as JSON instead of an HTML page
app.use((err, req, res, next) => {
  const isBadInput = err.name === "ValidationError" || err.name === "CastError";
  const statusCode = err.statusCode || (isBadInput ? 400 : 500);

  res.status(statusCode).json({
    statusCode,
    data: null,
    message: err.message,
    success: false,
    errors: err.errors || [],
  });
});

export { app };
