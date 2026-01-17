import BanquetCategory from "../models/BanquetCategory.model.js";

/* GET */
export const getCategories = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [categories, total] = await Promise.all([
      BanquetCategory.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      BanquetCategory.countDocuments(),
    ]);

    res.json({
      data: categories,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
};

/* CREATE */
export const createCategory = async (req, res) => {
  try {
    const { name, status } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }

    const exists = await BanquetCategory.findOne({ name });
    if (exists) {
      return res.status(409).json({ message: "Category already exists" });
    }

    const category = await BanquetCategory.create({
      name,
      status: status ?? true,
    });

    res.status(201).json(category);
  } catch {
    res.status(500).json({ message: "Failed to create category" });
  }
};

/* UPDATE */
export const updateCategory = async (req, res) => {
  try {
    const category = await BanquetCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json(category);
  } catch {
    res.status(500).json({ message: "Failed to update category" });
  }
};

/* TOGGLE */
export const toggleCategoryStatus = async (req, res) => {
  try {
    const category = await BanquetCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    category.status = !category.status;
    await category.save();

    res.json(category);
  } catch {
    res.status(500).json({ message: "Failed to toggle status" });
  }
};

/* DELETE */
export const deleteCategory = async (req, res) => {
  try {
    const category = await BanquetCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Category deleted successfully" });
  } catch {
    res.status(500).json({ message: "Failed to delete category" });
  }
};
