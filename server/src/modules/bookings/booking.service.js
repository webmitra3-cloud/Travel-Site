import Booking from './booking.model.js'
import Trek from '../treks/trek.model.js'
import User from '../users/user.model.js'
import BookingMessage from './bookingMessage.model.js'
import { createNotification } from '../notifications/notification.service.js'
import {
  sendBookingConfirmedEmail,
  sendTripReminderEmail,
} from '../../utils/mailer.js'

const REMINDER_THRESHOLDS = [1, 3, 7, 14, 30]

const toDateOnly = (value) => {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

const getDaysRemaining = (startDate) => {
  const today = toDateOnly(new Date())
  const target = toDateOnly(startDate)
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24))
}

const createRequestCode = () =>
  `EE-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`

const mapEmailStatus = (result, requested = true) => {
  if (!requested) return 'NOT_REQUESTED'
  return result?.sent ? 'SENT' : 'FAILED'
}

const buildTrekLabel = (booking) =>
  booking.trek?.name || booking.trekNameSnapshot || 'your trip'

const createUserBookingNotification = async ({
  booking,
  userId,
  kind,
  title,
  message,
  emailStatus = 'NOT_REQUESTED',
}) =>
  createNotification({
    user: userId,
    booking: booking._id,
    audienceRole: 'USER',
    kind,
    title,
    message,
    emailStatus,
    smsStatus: 'SKIPPED',
    metadata: {
      requestCode: booking.requestCode,
      startDate: booking.startDate,
      status: booking.status,
    },
  })

export const createBooking = async (userId, payload) => {
  const trekId = payload.trek || payload.trekId
  const [trek, user] = await Promise.all([
    trekId ? Trek.findById(trekId) : null,
    User.findById(userId).select('name phone'),
  ])
  const groupSize = Number(payload.groupSize || 1)
  const basePrice = trek?.price ? Number(trek.price) : 0
  const totalAmount =
    payload.totalAmount ?? (basePrice ? basePrice * groupSize : 0)

  const booking = await Booking.create({
    ...payload,
    user: userId,
    requestCode: payload.requestCode || createRequestCode(),
    totalAmount,
    trekNameSnapshot: trek?.name || payload.trekNameSnapshot || '',
    contactName: payload.contactName || user?.name || '',
    contactPhone: payload.contactPhone || user?.phone || '',
    crmReference: payload.crmReference || `CRM-${Date.now().toString().slice(-6)}`,
    latestUpdate:
      payload.latestUpdate || 'Trip request received. Waiting for admin confirmation.',
    paymentStatus: 'UNPAID',
  })

  await createUserBookingNotification({
    booking,
    userId,
    kind: 'BOOKING_REQUESTED',
    title: 'Trip request received',
    message: `Your request for ${trek?.name || 'the selected trip'} has been saved and is waiting for admin confirmation.`,
  })

  return booking
}

export const listMyBookings = async (userId) =>
  Booking.find({ user: userId }).populate('trek').sort({ createdAt: -1 })

export const listBookings = async ({
  page = 1,
  limit = 20,
  status,
  paymentStatus,
  startDateFrom,
  startDateTo,
  trekId,
}) => {
  const query = {}
  if (status) query.status = status
  if (paymentStatus) query.paymentStatus = paymentStatus
  if (trekId) query.trek = trekId
  if (startDateFrom || startDateTo) {
    query.startDate = {}
    if (startDateFrom) query.startDate.$gte = new Date(startDateFrom)
    if (startDateTo) query.startDate.$lte = new Date(startDateTo)
  }
  const skip = (Number(page) - 1) * Number(limit)
  const [items, total] = await Promise.all([
    Booking.find(query)
      .populate('user', 'name email phone preferredContactMethod notificationPreferences')
      .populate('trek', 'name days price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Booking.countDocuments(query),
  ])
  return { items, total, page: Number(page), limit: Number(limit) }
}

export const updateBooking = async (id, payload) => {
  const booking = await Booking.findById(id)
    .populate('user', 'name email phone notificationPreferences')
    .populate('trek', 'name')

  if (!booking) {
    return null
  }

  const previousStatus = booking.status
  const previousLatestUpdate = booking.latestUpdate

  Object.assign(booking, payload)

  if (booking.status === 'CONFIRMED' && !booking.confirmedAt) {
    booking.confirmedAt = new Date()
  }

  if (payload.status === 'CONFIRMED' && !payload.latestUpdate) {
    booking.latestUpdate =
      previousLatestUpdate || 'Your trip has been confirmed and is ready to review.'
  }

  await booking.save()

  if (previousStatus !== 'CONFIRMED' && booking.status === 'CONFIRMED' && booking.user) {
    let emailResult = { sent: false }
    const emailRequested = booking.user.notificationPreferences?.email !== false

    if (emailRequested) {
      try {
        emailResult = await sendBookingConfirmedEmail(booking)
      } catch (error) {
        emailResult = { sent: false, reason: error.message || 'Email delivery failed' }
      }
    }

    await createUserBookingNotification({
      booking,
      userId: booking.user._id,
      kind: 'BOOKING_CONFIRMED',
      title: 'Trip confirmed',
      message: `${buildTrekLabel(booking)} has been confirmed. You can now chat with the trip owner and review CRM details in your profile.`,
      emailStatus: mapEmailStatus(emailResult, emailRequested),
    })
  } else if (
    payload.latestUpdate &&
    payload.latestUpdate !== previousLatestUpdate &&
    booking.user
  ) {
    await createUserBookingNotification({
      booking,
      userId: booking.user._id,
      kind: 'BOOKING_UPDATED',
      title: 'Trip details updated',
      message: payload.latestUpdate,
    })
  }

  return booking
}

export const syncUpcomingTripReminders = async (userId) => {
  const bookings = await Booking.find({
    user: userId,
    status: 'CONFIRMED',
    startDate: { $ne: null },
  })
    .populate('user', 'name email phone notificationPreferences')
    .populate('trek', 'name')

  await Promise.all(
    bookings.map(async (booking) => {
      const daysRemaining = getDaysRemaining(booking.startDate)
      if (daysRemaining < 0) return

      const reminderThreshold = REMINDER_THRESHOLDS.find(
        (threshold) => daysRemaining <= threshold,
      )

      if (!reminderThreshold) return

      const alreadySent = booking.reminderHistory.some(
        (item) => item.daysRemaining === reminderThreshold,
      )

      if (alreadySent) return

      const emailRequested =
        booking.user?.notificationPreferences?.email !== false &&
        booking.user?.notificationPreferences?.tripReminders !== false

      let emailResult = { sent: false }
      if (emailRequested) {
        try {
          emailResult = await sendTripReminderEmail(booking, reminderThreshold)
        } catch (error) {
          emailResult = { sent: false, reason: error.message || 'Email delivery failed' }
        }
      }

      booking.reminderHistory.push({
        daysRemaining: reminderThreshold,
        sentAt: new Date(),
        emailStatus: mapEmailStatus(emailResult, emailRequested),
      })
      await booking.save()

      await createUserBookingNotification({
        booking,
        userId: booking.user._id,
        kind: 'TRIP_REMINDER',
        title: `${reminderThreshold}-day trip reminder`,
        message: `${buildTrekLabel(booking)} starts in ${daysRemaining} day${daysRemaining === 1 ? '' : 's'}. Check your profile for owner contact details and latest updates.`,
        emailStatus: mapEmailStatus(emailResult, emailRequested),
      })
    }),
  )
}

const getBookingForRequester = async (bookingId, requester) => {
  const booking = await Booking.findById(bookingId)
    .populate('user', 'name email role')
    .populate('trek', 'name')

  if (!booking) {
    const error = new Error('Booking not found')
    error.status = 404
    throw error
  }

  const isOwner = booking.user?._id?.toString() === requester.id
  const isAdmin = requester.role === 'ADMIN'

  if (!isOwner && !isAdmin) {
    const error = new Error('Forbidden')
    error.status = 403
    throw error
  }

  return booking
}

export const listBookingMessages = async (bookingId, requester) => {
  await getBookingForRequester(bookingId, requester)
  return BookingMessage.find({ booking: bookingId })
    .populate('sender', 'name role')
    .sort({ createdAt: 1 })
}

export const createBookingMessage = async (bookingId, requester, payload) => {
  const booking = await getBookingForRequester(bookingId, requester)
  const senderRole = requester.role === 'ADMIN' ? 'ADMIN' : 'USER'

  const message = await BookingMessage.create({
    booking: booking._id,
    sender: requester.id,
    senderRole,
    message: payload.message,
  })

  const populatedMessage = await BookingMessage.findById(message._id).populate(
    'sender',
    'name role',
  )

  if (senderRole === 'ADMIN' && booking.user?._id) {
    await createUserBookingNotification({
      booking,
      userId: booking.user._id,
      kind: 'CHAT_MESSAGE',
      title: 'New message from trip owner',
      message: payload.message,
    })
  }

  return populatedMessage
}
