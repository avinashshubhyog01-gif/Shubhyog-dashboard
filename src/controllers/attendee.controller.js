import Attendee from "../models/Attendee.js";

/* =========================
   GET /api/attendees
========================= */
export const getAttendees = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;

    page = Number(page);
    limit = Number(limit);
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Attendee.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Attendee.countDocuments(),
    ]);

    res.json({
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch attendees" });
  }
};

/* =========================
   POST /api/attendees
========================= */
export const createAttendee = async (req, res) => {
  try {
    const attendee = await Attendee.create({
      ...req.body,
      image: req.file
        ? `/uploads/attendees/${req.file.filename}`
        : undefined,
    });

    res.status(201).json({
      success: true,
      message: "Attendee added successfully",
      data: attendee,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* =========================
   GET /api/attendees/:id
========================= */
export const getAttendeeById = async (req, res) => {
  try {
    const attendee = await Attendee.findById(req.params.id);

    if (!attendee) {
      return res.status(404).json({ message: "Attendee not found" });
    }

    res.json({ data: attendee });
  } catch {
    res.status(500).json({ message: "Failed to fetch attendee" });
  }
};

/* =========================
   PUT /api/attendees/:id
========================= */
export const updateAttendee = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
    };

    if (req.file) {
      updateData.image = `/uploads/attendees/${req.file.filename}`;
    }

    const attendee = await Attendee.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!attendee) {
      return res.status(404).json({ message: "Attendee not found" });
    }

    res.json({
      success: true,
      message: "Attendee updated successfully",
      data: attendee,
    });
  } catch {
    res.status(500).json({ message: "Failed to update attendee" });
  }
};

/* =========================
   DELETE /api/attendees/:id
========================= */
export const deleteAttendee = async (req, res) => {
  try {
    const attendee = await Attendee.findByIdAndDelete(req.params.id);

    if (!attendee) {
      return res.status(404).json({ message: "Attendee not found" });
    }

    res.json({
      success: true,
      message: "Attendee deleted successfully",
    });
  } catch {
    res.status(500).json({ message: "Failed to delete attendee" });
  }
};
