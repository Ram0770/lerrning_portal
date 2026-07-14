import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    videoId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    note: { type: String, default: "", trim: true },
    timestamp: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

export default mongoose.models.Bookmark || mongoose.model("Bookmark", bookmarkSchema);
