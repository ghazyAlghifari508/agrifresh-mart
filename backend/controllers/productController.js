import Product from '../models/Product.js';
import '../models/Store.js';
import '../models/Category.js';

// @desc    Fetch all products with filtering & pagination
// @route   GET /api/v1/products
// @access  Public
export const getProducts = async (req, res, next) => {
  try {
    const pageSize = 12;
    const page = Number(req.query.pageNumber) || 1;

    // Search keyword
    const keyword = req.query.keyword
      ? {
          $text: { $search: req.query.keyword },
        }
      : {};

    // Filter by Category
    const category = req.query.category
      ? { categoryId: req.query.category }
      : {};

    // Filter by ProductType
    const productType = req.query.productType
      ? { productType: req.query.productType }
      : {};

    const query = { ...keyword, ...category, ...productType, status: 'active' };

    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('storeId', 'name slug province city rating')
      .populate('categoryId', 'name slug')
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      success: true,
      data: products,
      meta: {
        page,
        pages: Math.ceil(count / pageSize),
        total: count,
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product
// @route   GET /api/v1/products/:id
// @access  Public
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('storeId', 'name slug province city rating verificationStatus')
      .populate('categoryId', 'name slug');

    if (product) {
      res.json({ success: true, data: product });
    } else {
      res.status(404).json({ success: false, message: 'Product not found' });
    }
  } catch (error) {
    next(error);
  }
};
