import mongoose from "mongoose";

const BanquetCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("BanquetCategory", BanquetCategorySchema);
