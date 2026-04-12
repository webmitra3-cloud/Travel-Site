import * as dashboardService from './dashboard.service.js'

export const getDashboardSummary = async (req, res, next) => {
  try {
    const data = await dashboardService.getDashboardSummary()
    res.json(data)
  } catch (error) {
    next(error)
  }
}

export const listUsers = async (req, res, next) => {
  try {
    const data = await dashboardService.listUsers(req.query)
    res.json(data)
  } catch (error) {
    next(error)
  }
}

export const exportTripsPdf = async (req, res, next) => {
  try {
    const pdfBuffer = await dashboardService.exportTripsPdf()
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename=\"trip-crm-report.pdf\"')
    res.send(pdfBuffer)
  } catch (error) {
    next(error)
  }
}
