import express from "express";
import {
  getBanquets,
  getBanquetById,
  updateBanquetStatus,
  deleteBanquet,
} from "../controllers/banquetController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All banquet routes require JWT authentication
router.get("/", protect, getBanquets);
router.get("/:id", protect, getBanquetById);
router.put("/:id/status", protect, updateBanquetStatus);
router.delete("/:id", protect, deleteBanquet);

export default router;
