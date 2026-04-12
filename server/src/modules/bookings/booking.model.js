import mongoose from 'mongoose'

const BookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    trek: { type: mongoose.Schema.Types.ObjectId, ref: 'Trek_Package', required: true },
    requestCode: { type: String, default: '' },
    trekNameSnapshot: { type: String, default: '' },
    startDate: { type: Date, required: true },
    groupSize: { type: Number, default: 1 },
    contactName: { type: String, default: '' },
    contactPhone: { type: String, default: '' },
    notes: { type: String, default: '' },
    crmReference: { type: String, default: '' },
    assignedOwnerName: { type: String, default: '' },
    assignedOwnerEmail: { type: String, default: '' },
    assignedOwnerPhone: { type: String, default: '' },
    meetingPoint: { type: String, default: '' },
    pickupLocation: { type: String, default: '' },
    latestUpdate: { type: String, default: '' },
    adminNotes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
    },
    confirmedAt: { type: Date, default: null },
    totalAmount: { type: Number, default: 0 },
    paymentStatus: {
      type: String,
      enum: ['UNPAID', 'PROCESSING', 'PAID', 'FAILED'],
      default: 'UNPAID',
    },
    paymentProvider: { type: String, default: '' },
    transactionId: { type: String, default: '' },
    paidAt: { type: Date, default: null },
    reminderHistory: [
      {
        daysRemaining: { type: Number, default: 0 },
        sentAt: { type: Date, default: Date.now },
        emailStatus: {
          type: String,
          enum: ['NOT_REQUESTED', 'SENT', 'SKIPPED', 'FAILED'],
          default: 'NOT_REQUESTED',
        },
      },
    ],
  },
  { timestamps: true },
)

const Booking = mongoose.model('Booking', BookingSchema)

export default Booking
