import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    videoId: { type: String, required: true, index: true },
    seconds: { type: Number, default: 0, min: 0 },
    percent: { type: Number, default: 0, min: 0, max: 100 }
  },
  { timestamps: true }
);

progressSchema.index({ userId: 1, videoId: 1 }, { unique: true });

export default mongoose.models.Progress || mongoose.model("Progress", progressSchema);
