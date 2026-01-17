import express from "express";
import cors from "cors";
import path from "path";

import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import accountRoutes from "./routes/accountRoutes.js";
import muhuratRoutes from "./routes/muhuratRoutes.js";
import venueRoutes from "./routes/venueRoutes.js";
import banquetRoutes from "./routes/banquetRoutes.js";
import bookingOversightRoutes from "./routes/bookingOversightRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import appBrandingRoutes from "./routes/appBrandingRoutes.js";
import BanquetCategoryRoutes from "./routes/BanquetCategory.routes.js";
import attendeeRoutes from "./routes/attendee.routes.js";

const app = express();

/* ================= CORS ================= */
/* FIXED: supports credentials properly */
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite
      "http://localhost:3000", // React (if any)
    ],
    credentials: true,
  })
);

/* ================= MIDDLEWARE ================= */
app.use(express.json());

/* ================= STATIC FILES ================= */
/* SINGLE, CORRECT STATIC SERVE */
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

/* ================= ROUTES ================= */

/* Auth & Core */
app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/accounts", accountRoutes);

/* API */
app.use("/api/bookings", bookingRoutes);
app.use("/api/muhurat", muhuratRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/banquets", banquetRoutes);
app.use("/api/booking-oversight", bookingOversightRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin/banquet-categories", BanquetCategoryRoutes);
app.use("/api/branding", appBrandingRoutes);
app.use("/api/attendees", attendeeRoutes);

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;
