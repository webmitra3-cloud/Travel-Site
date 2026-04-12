import mongoose from 'mongoose'

const NotificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', default: null },
    audienceRole: {
      type: String,
      enum: ['USER', 'ADMIN'],
      default: 'USER',
    },
    kind: {
      type: String,
      enum: [
        'BOOKING_REQUESTED',
        'BOOKING_CONFIRMED',
        'BOOKING_UPDATED',
        'TRIP_REMINDER',
        'CHAT_MESSAGE',
      ],
      default: 'BOOKING_UPDATED',
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    emailStatus: {
      type: String,
      enum: ['NOT_REQUESTED', 'SENT', 'SKIPPED', 'FAILED'],
      default: 'NOT_REQUESTED',
    },
    smsStatus: {
      type: String,
      enum: ['NOT_REQUESTED', 'SENT', 'SKIPPED', 'FAILED'],
      default: 'NOT_REQUESTED',
    },
    readAt: { type: Date, default: null },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
)

const Notification = mongoose.model('Notification', NotificationSchema)

export default Notification
