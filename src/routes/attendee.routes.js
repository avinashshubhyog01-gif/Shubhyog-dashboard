import express from "express";
import {
  getAttendees,
  createAttendee,
  getAttendeeById,
  updateAttendee,
  deleteAttendee,
} from "../controllers/attendee.controller.js";

// Reuse bannerUpload config for attendees until a dedicated config exists
import { bannerUpload as attendeeUpload } from "../utils/multerConfig.js";

const router = express.Router();

/* =========================
   GET ALL ATTENDEES
   GET /api/attendees?page=1&limit=10
========================= */
router.get("/", getAttendees);

/* =========================
   CREATE ATTENDEE
   POST /api/attendees
   multipart/form-data
   field: image
========================= */
router.post(
  "/",
  attendeeUpload.single("image"),
  createAttendee
);

/* =========================
   GET ATTENDEE BY ID
   GET /api/attendees/:id
========================= */
router.get("/:id", getAttendeeById);

/* =========================
   UPDATE ATTENDEE
   PUT /api/attendees/:id
   multipart/form-data
   field: image
========================= */
router.put(
  "/:id",
  attendeeUpload.single("image"),
  updateAttendee
);

/* =========================
   DELETE ATTENDEE
   DELETE /api/attendees/:id
========================= */
router.delete("/:id", deleteAttendee);

export default router;
