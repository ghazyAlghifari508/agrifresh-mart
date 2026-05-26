import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    chatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chat', required: true, index: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String },
    type: { type: String, enum: ['text', 'image', 'order_ref'], default: 'text' },
    imageUrl: { type: String },
    orderRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    sentAt: { type: Date, default: Date.now },
  },
  {
    timestamps: false, // Custom sentAt used instead of createdAt
  }
);

const Message = mongoose.model('Message', messageSchema);
export default Message;
