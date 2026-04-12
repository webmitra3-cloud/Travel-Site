import mongoose from 'mongoose'

const InquirySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    requestType: {
      type: String,
      enum: ['GENERAL', 'TRIP_REQUEST'],
      default: 'GENERAL',
    },
    name: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    country: { type: String, default: '' },
    destination: { type: String, default: '' },
    travelDate: { type: Date, default: null },
    duration: { type: String, default: '' },
    groupSize: { type: Number, default: null },
    budget: { type: String, default: '' },
    language: {
      type: String,
      enum: ['en', 'hi', 'ne', 'ja', 'zh'],
      default: 'en',
    },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, default: 'NEW' },
  },
  { timestamps: true },
)

const Inquiry = mongoose.model('Inquiry', InquirySchema)

export default Inquiry
