import { Router } from 'express'
import { z } from 'zod'
import authMiddleware from '../../middleware/authMiddleware.js'
import { getMyProfile, updateMyProfile } from './profile.controller.js'

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body)
    next()
  } catch (error) {
    res.status(400).json({ message: 'Validation error', errors: error.errors })
  }
}

const profileUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
  country: z.string().optional(),
  bio: z.string().max(500).optional(),
  avatar: z.string().optional(),
  preferredContactMethod: z.enum(['EMAIL', 'SMS', 'BOTH']).optional(),
  notificationPreferences: z
    .object({
      email: z.boolean().optional(),
      sms: z.boolean().optional(),
      tripReminders: z.boolean().optional(),
      marketing: z.boolean().optional(),
    })
    .optional(),
})

const profileRoutes = Router()

profileRoutes.use(authMiddleware)
profileRoutes.get('/me', getMyProfile)
profileRoutes.patch('/me', validate(profileUpdateSchema), updateMyProfile)

export default profileRoutes
