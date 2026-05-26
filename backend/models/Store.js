import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      index: true,
    },
    storeType: {
      type: String,
      enum: ['petani', 'koperasi', 'distributor_saprodi'],
      required: true,
    },
    name: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    logo: { type: String }, // Cloudinary URL
    banner: { type: String },
    province: { type: String, required: true },
    city: { type: String, required: true },
    fullAddress: { type: String, required: true },
    coordinates: { lat: Number, lng: Number },
    verificationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    verificationDocs: {
      ktpUrl: String,
      businessPhotoUrl: String,
      ktpNumber: String,
    },
    rejectionReason: String,
    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    totalSales: { type: Number, default: 0 },
    isOpen: { type: Boolean, default: true },
    operatingHours: { type: String },
    bankAccount: {
      bankName: String,
      accountNumber: String,
      accountName: String,
    },
    balance: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

const Store = mongoose.model('Store', storeSchema);
export default Store;
