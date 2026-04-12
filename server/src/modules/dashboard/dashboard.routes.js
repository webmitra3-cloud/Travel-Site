import { Router } from 'express'
import authMiddleware from '../../middleware/authMiddleware.js'
import roleMiddleware from '../../middleware/roleMiddleware.js'
import {
  exportTripsPdf,
  getDashboardSummary,
  listUsers,
} from './dashboard.controller.js'

const adminDashboardRoutes = Router()

adminDashboardRoutes.use(authMiddleware, roleMiddleware('ADMIN'))
adminDashboardRoutes.get('/summary', getDashboardSummary)
adminDashboardRoutes.get('/users', listUsers)
adminDashboardRoutes.get('/export/pdf', exportTripsPdf)

export { adminDashboardRoutes }
