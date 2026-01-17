import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  mobile: {
    type: String,
    required: true,
    unique: true, // ✅ KEEP THIS
  },

  roles: {
    type: [String],
    enum: ["user", "superadmin", "banquetadmin"],
    default: ["user"],
  },

  name: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("User", userSchema);
