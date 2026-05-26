import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    type: { type: String, enum: ['sale', 'refund', 'withdrawal', 'fee'], required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    note: { type: String },
    processedAt: { type: Date },
  },
  {
    timestamps: true, // Only createdAt is needed but timestamps adds updatedAt too
  }
);

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;
