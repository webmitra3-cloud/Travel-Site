import mongoose from 'mongoose'

const BookingMessageSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    senderRole: {
      type: String,
      enum: ['USER', 'ADMIN'],
      required: true,
    },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true },
)

const BookingMessage = mongoose.model('BookingMessage', BookingMessageSchema)

export default BookingMessage
