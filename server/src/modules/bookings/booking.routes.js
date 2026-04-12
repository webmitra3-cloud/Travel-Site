import { Router } from 'express'
import { z } from 'zod'
import authMiddleware from '../../middleware/authMiddleware.js'
import roleMiddleware from '../../middleware/roleMiddleware.js'
import {
  createBooking,
  createBookingMessage,
  listMyBookings,
  listBookingMessages,
  listBookings,
  updateBooking,
  getInvoice,
} from './booking.controller.js'

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body)
    next()
  } catch (error) {
    res.status(400).json({ message: 'Validation error', errors: error.errors })
  }
}

const bookingSchema = z.object({
  trek: z.string().min(1).optional(),
  trekId: z.string().min(1).optional(),
  startDate: z.coerce.date(),
  groupSize: z.coerce.number().min(1).max(20).optional(),
  peopleCount: z.coerce.number().min(1).max(20).optional(),
  contactName: z.string().optional(),
  contactPhone: z.string().optional(),
  notes: z.string().optional(),
  totalAmount: z.coerce.number().optional(),
}).refine((data) => data.trek || data.trekId, {
  message: 'trek or trekId is required',
})

const bookingUpdateSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']).optional(),
  paymentStatus: z.enum(['UNPAID', 'PROCESSING', 'PAID', 'FAILED']).optional(),
  crmReference: z.string().optional(),
  assignedOwnerName: z.string().optional(),
  assignedOwnerEmail: z.string().optional(),
  assignedOwnerPhone: z.string().optional(),
  meetingPoint: z.string().optional(),
  pickupLocation: z.string().optional(),
  latestUpdate: z.string().optional(),
  adminNotes: z.string().optional(),
})

const bookingMessageSchema = z.object({
  message: z.string().min(1).max(2000),
})

const bookingRoutes = Router()
const adminBookingRoutes = Router()

bookingRoutes.use(authMiddleware)
bookingRoutes.post('/', validate(bookingSchema), createBooking)
bookingRoutes.get('/me', listMyBookings)
bookingRoutes.get('/:id/messages', listBookingMessages)
bookingRoutes.post('/:id/messages', validate(bookingMessageSchema), createBookingMessage)
bookingRoutes.get('/:id/invoice', getInvoice)

adminBookingRoutes.use(authMiddleware, roleMiddleware('ADMIN'))
adminBookingRoutes.get('/', listBookings)
adminBookingRoutes.put('/:id', validate(bookingUpdateSchema), updateBooking)

export { bookingRoutes, adminBookingRoutes }
