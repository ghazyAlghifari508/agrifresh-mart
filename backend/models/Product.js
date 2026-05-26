import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    images: [{ type: String }], // Cloudinary URLs, max 8
    productType: { type: String, enum: ['hasil_panen', 'saprodi'], required: true },
    unit: { type: String, required: true }, // "kg", "ikat", "karung", "liter", "pcs"
    stock: { type: Number, required: true, default: 0 },
    minOrderQty: { type: Number, default: 1 }, // MOQ
    weight: { type: Number, required: true }, // grams, for shipping calc
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
    }, // cm
    pricing: {
      basePrice: { type: Number, required: true }, // eceran
      wholesaleTiers: [
        {
          minQty: Number,
          price: Number,
        },
      ],
    },
    attributes: { // flexible key-value
      variety: String, // varietas
      harvestDate: Date,
      origin: String, // asal daerah
      isOrganic: { type: Boolean, default: false, index: true },
      certifications: [{ type: String }],
    },
    tags: [{ type: String }],
    status: { type: String, enum: ['active', 'inactive', 'draft', 'rejected'], default: 'active', index: true },
    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    totalSold: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

// Indexes
// Standard text index as placeholder before setting up MongoDB Atlas Search
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ productType: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
