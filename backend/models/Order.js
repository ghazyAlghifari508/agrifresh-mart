import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true }, // e.g. "AGR-20260525-0001"
    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: {
      type: String,
      enum: [
        'pending_payment', 'payment_expired',
        'paid', 'confirmed', 'packed',
        'shipped', 'delivered', 'completed',
        'cancelled', 'disputed', 'refunded'
      ],
      default: 'pending_payment',
    },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true },
        productName: { type: String, required: true },
        productImage: { type: String },
        unit: { type: String },
        qty: { type: Number, required: true },
        pricePerUnit: { type: Number, required: true },
        subtotal: { type: Number, required: true },
      }
    ],
    shippingAddress: {
      fullAddress: String,
      city: String,
      province: String,
      postalCode: String,
    },
    shipping: {
      courier: String,
      service: String,
      cost: Number,
      trackingNumber: String,
      estimatedDelivery: Date,
    },
    payment: {
      method: String,
      gateway: { type: String, enum: ['midtrans', 'xendit'] },
      transactionId: String,
      paidAt: Date,
      expiredAt: Date,
    },
    pricing: {
      subtotal: { type: Number, required: true },
      shippingCost: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      platformFee: { type: Number, default: 0 },
      total: { type: Number, required: true },
    },
    escrow: {
      status: { type: String, enum: ['held', 'released', 'refunded'], default: 'held' },
      releasedAt: Date,
    },
    notes: String,
    confirmedAt: Date,
    packedAt: Date,
    shippedAt: Date,
    deliveredAt: Date,
    completedAt: Date,
    cancelledAt: Date,
    cancelReason: String,
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
