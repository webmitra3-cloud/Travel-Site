import * as inquiryService from './inquiry.service.js'
import { sendTripRequestEmails } from '../../utils/mailer.js'

export const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await inquiryService.createInquiry(
      req.body,
      req.user?.id,
    )
    let emailStatus = { sent: false, reason: 'Not requested' }

    if (inquiry.requestType === 'TRIP_REQUEST') {
      try {
        emailStatus = await sendTripRequestEmails(inquiry)
      } catch (mailError) {
        emailStatus = { sent: false, reason: mailError.message || 'Email delivery failed' }
      }
    }

    res.status(201).json({ inquiry, emailStatus })
  } catch (error) {
    next(error)
  }
}

export const listInquiries = async (req, res, next) => {
  try {
    const result = await inquiryService.listInquiries(req.query)
    res.json(result)
  } catch (error) {
    next(error)
  }
}
