import { Router } from 'express'
import { z } from 'zod'
import authMiddleware from '../../middleware/authMiddleware.js'
import roleMiddleware from '../../middleware/roleMiddleware.js'
import { createInquiry, listInquiries } from './inquiry.controller.js'

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body)
    next()
  } catch (error) {
    res.status(400).json({ message: 'Validation error', errors: error.errors })
  }
}

const inquirySchema = z
  .object({
    requestType: z.enum(['GENERAL', 'TRIP_REQUEST']).optional().default('GENERAL'),
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    country: z.string().optional(),
    destination: z.string().optional(),
    travelDate: z.coerce.date().optional(),
    duration: z.string().optional(),
    groupSize: z.coerce.number().min(1).max(50).optional(),
    budget: z.string().optional(),
    language: z.enum(['en', 'hi', 'ne', 'ja', 'zh']).optional().default('en'),
    subject: z.string().min(3),
    message: z.string().min(10),
  })
  .superRefine((data, ctx) => {
    if (data.requestType === 'TRIP_REQUEST') {
      if (!data.name?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Name is required for trip requests',
          path: ['name'],
        })
      }
      if (!data.email?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Email is required for trip requests',
          path: ['email'],
        })
      }
      if (!data.destination?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Destination is required for trip requests',
          path: ['destination'],
        })
      }
    }
  })

const inquiryRoutes = Router()
const adminInquiryRoutes = Router()

inquiryRoutes.post('/', validate(inquirySchema), createInquiry)

adminInquiryRoutes.use(authMiddleware, roleMiddleware('ADMIN'))
adminInquiryRoutes.get('/', listInquiries)

export { inquiryRoutes, adminInquiryRoutes }
