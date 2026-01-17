import { Router } from "express";
import {
  getDashboardStats,
  getRevenueStats,
} from "../controllers/dashboardController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();

/* ================= DASHBOARD ================= */
router.get("/stats", protect, getDashboardStats);
router.get("/revenue", protect, getRevenueStats);

export default router;
