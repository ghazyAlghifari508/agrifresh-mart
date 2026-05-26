import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema(
  {
    participants: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ], // [buyerId, sellerId]
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' }, // optional
    lastMessage: {
      content: String,
      senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      sentAt: Date,
    },
    unreadCount: {
      type: Map,
      of: Number, // { "userId1": 2, "userId2": 0 }
    },
  },
  {
    timestamps: true,
  }
);

// Index participants to quickly find chats for a user
chatSchema.index({ participants: 1 });

const Chat = mongoose.model('Chat', chatSchema);
export default Chat;
