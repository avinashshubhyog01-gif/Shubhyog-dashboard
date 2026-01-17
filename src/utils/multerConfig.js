import multer from "multer";
import path from "path";
import fs from "fs";

/* =========================
   HELPER: Ensure folder
========================= */
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

/* =========================
   COMMON FILE FILTER
========================= */
const imageFileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    cb(new Error("Only image files allowed"), false);
  } else {
    cb(null, true);
  }
};

/* =========================
   BANNER UPLOAD (EXISTING)
========================= */
const bannerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/banners";
    ensureDir(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `banner-${Date.now()}${path.extname(file.originalname)}`);
  },
});

export const bannerUpload = multer({
  storage: bannerStorage,
  fileFilter: imageFileFilter,
});

/* =========================
   ATTENDEE IMAGE UPLOAD
========================= */
const attendeeStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/attendees";
    ensureDir(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `attendee-${Date.now()}${path.extname(file.originalname)}`);
  },
});

export const attendeeUpload = multer({
  storage: attendeeStorage,
  fileFilter: imageFileFilter,
});

/* =========================
   VENUE IMAGE UPLOAD (FUTURE)
========================= */
const venueStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/venues";
    ensureDir(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `venue-${Date.now()}${path.extname(file.originalname)}`);
  },
});

export const venueUpload = multer({
  storage: venueStorage,
  fileFilter: imageFileFilter,
});
