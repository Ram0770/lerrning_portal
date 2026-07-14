import express from "express";
import { requireAuth } from "../middleware/auth.js";
import Progress from "../models/Progress.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", async (request, response) => {
  const progress = await Progress.find({ userId: request.user.id });
  response.json(progress);
});

router.put("/:videoId", async (request, response) => {
  const progress = await Progress.findOneAndUpdate(
    { userId: request.user.id, videoId: request.params.videoId },
    { ...request.body, videoId: request.params.videoId, userId: request.user.id },
    { upsert: true, new: true }
  );
  response.json(progress);
});

export default router;
