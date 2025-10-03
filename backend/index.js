import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { connectDB } from "./db.js";
import performance from "./middlewares/performance.js";
import eventsRouter from "./controllers/events.js";
import authRouter from "./controllers/auth.js";

const app = express();
const PORT = 3030;

app.use(express.json());
app.use(cookieParser());
app.use(performance);
app.use("/api/auth", authRouter);
app.use("/api/events", eventsRouter);

app.get("/health", (req, res) => {
  const state = mongoose.connection.readyState;
  res.json({ status: "UP", db: state === 1 ? "connected" : "disconnected" });
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
});
