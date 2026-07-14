import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import bookmarkRoutes from "./routes/bookmarks.js";
import progressRoutes from "./routes/progress.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: ["http://127.0.0.1:5175", "http://localhost:5175"], credentials: true }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? "connected" : "localStorage fallback ready"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/progress", progressRoutes);

async function start() {
  if (process.env.MONGO_URI) {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } else {
    console.log("MONGO_URI not set. Client can use LocalStorage fallback.");
  }

  app.listen(port, () => {
    console.log(`GVCC API running on http://127.0.0.1:${port}`);
  });
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
