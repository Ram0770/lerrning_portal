import express from "express";
import { requireAuth } from "../middleware/auth.js";
import Bookmark from "../models/Bookmark.js";

const router = express.Router();

router.use(requireAuth);

router.get("/:videoId", async (request, response) => {
  const bookmarks = await Bookmark.find({ userId: request.user.id, videoId: request.params.videoId }).sort({ timestamp: 1 });
  response.json(bookmarks);
});

router.post("/", async (request, response) => {
  const bookmark = await Bookmark.create({ ...request.body, userId: request.user.id });
  response.status(201).json(bookmark);
});

router.put("/:id", async (request, response) => {
  const bookmark = await Bookmark.findOneAndUpdate({ _id: request.params.id, userId: request.user.id }, request.body, { new: true });
  response.json(bookmark);
});

router.delete("/:id", async (request, response) => {
  await Bookmark.deleteOne({ _id: request.params.id, userId: request.user.id });
  response.status(204).end();
});

export default router;
