// shubhyog_backend/src/routes/venueRoutes.js
import express from "express";
import {
  getVenues,
  getVenueById,
  createVenue,
  updateVenue,
  deleteVenue,
} from "../controllers/venueController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All venue routes require JWT authentication
router.get("/", protect, getVenues);
router.get("/:id", protect, getVenueById);
router.post("/", protect, createVenue);
router.put("/:id", protect, updateVenue);
router.delete("/:id", protect, deleteVenue);

export default router;
