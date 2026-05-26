import Category from '../models/Category.js';

// @desc    Fetch all active categories
// @route   GET /api/v1/categories
// @access  Public
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ order: 1 });
    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};
