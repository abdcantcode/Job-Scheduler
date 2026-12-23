import mongoose from "mongoose";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Job } from "../models/jobs.model.js";

const createJob = asyncHandler(async (req, res) => {
  const { title, company, applicationLink, status, appliedDate, notes } = req.body ?? {};

  if (!title?.trim() || !company?.trim()) {
    throw new ApiError(400, "Title and company are required");
  }

  const job = await Job.create({
    title,
    company,
    applicationLink,
    status,
    appliedDate,
    notes,
  });

  return res.status(201).json(new ApiResponse(201, job, "Job created"));
});

const getAllJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({}).sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse(200, jobs, "Jobs fetched"));
});

const getJobById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, "Invalid job id");
  }

  const job = await Job.findById(id);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return res.status(200).json(new ApiResponse(200, job, "Job fetched"));
});

const updateJob = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, "Invalid job id");
  }

  const allowed = ["title", "company", "applicationLink", "status", "appliedDate", "notes"];
  const updates = {};

  for (const field of allowed) {
    if (req.body?.[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, "Nothing to update");
  }

  const job = await Job.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return res.status(200).json(new ApiResponse(200, job, "Job updated"));
});

const deleteJob = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, "Invalid job id");
  }

  const job = await Job.findByIdAndDelete(id);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return res.status(200).json(new ApiResponse(200, job, "Job deleted"));
});

export { createJob, getAllJobs, getJobById, updateJob, deleteJob };
