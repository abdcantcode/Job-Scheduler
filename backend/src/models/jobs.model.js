import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    applicationLink: { type: String, trim: true },
    status: {
      type: String,
      enum: ["applied", "waiting", "interviewing", "offer", "rejected"],
      default: "applied",
    },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

export const Job = mongoose.model("Job", jobSchema);
