import { Router } from 'express'
import authMiddleware from '../../middleware/authMiddleware.js'
import {
  listMyNotifications,
  markNotificationRead,
} from './notification.controller.js'

const notificationRoutes = Router()

notificationRoutes.use(authMiddleware)
notificationRoutes.get('/me', listMyNotifications)
notificationRoutes.patch('/:id/read', markNotificationRead)

export default notificationRoutes
