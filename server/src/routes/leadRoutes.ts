import express from "express";

import {
  createLead,
  getLeads,
  updateLeadStatus,
  deleteLead,
  getSingleLead
} from "../controllers/leadController";

import { protect } from "../middleware/authMiddleware";
import { adminOnly } from "../middleware/roleMiddleware";

const router = express.Router();

// Protected Routes
router.post("/create", protect, createLead);
router.get("/", protect, getLeads);
router.get("/:id", protect, getSingleLead);

// Admin Only Routes
router.put("/update/:id", protect, adminOnly, updateLeadStatus);
router.delete("/delete/:id", protect, adminOnly, deleteLead);

export default router;