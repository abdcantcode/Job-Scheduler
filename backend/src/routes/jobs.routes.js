import { Router } from "express";
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../controllers/jobs.controller.js";

const router = Router();

router.route("/").post(createJob).get(getAllJobs);
router.route("/:id").get(getJobById).patch(updateJob).delete(deleteJob);

export default router;
