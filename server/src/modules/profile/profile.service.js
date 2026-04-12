import User from '../users/user.model.js'
import Booking from '../bookings/booking.model.js'
import Notification from '../notifications/notification.model.js'
import { syncUpcomingTripReminders } from '../bookings/booking.service.js'

const profileSelect =
  '_id name email phone country bio avatar role preferredContactMethod notificationPreferences createdAt updatedAt'

export const getMyProfile = async (userId) => {
  await syncUpcomingTripReminders(userId)

  const [user, bookings, recentNotifications] = await Promise.all([
    User.findById(userId).select(profileSelect),
    Booking.find({ user: userId })
      .populate('trek', 'name days difficulty price image')
      .sort({ createdAt: -1 }),
    Notification.find({ user: userId, audienceRole: 'USER' })
      .populate({
        path: 'booking',
        select: 'requestCode startDate status trekNameSnapshot',
      })
      .sort({ createdAt: -1 })
      .limit(8),
  ])

  if (!user) {
    const error = new Error('User not found')
    error.status = 404
    throw error
  }

  const now = new Date()
  const totalTrips = bookings.length
  const confirmedTrips = bookings.filter((item) => item.status === 'CONFIRMED').length
  const pendingTrips = bookings.filter((item) => item.status === 'PENDING').length
  const upcomingTrips = bookings.filter(
    (item) => item.status === 'CONFIRMED' && new Date(item.startDate) >= now,
  ).length
  const nextTrip =
    bookings
      .filter((item) => item.status === 'CONFIRMED' && new Date(item.startDate) >= now)
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))[0] || null

  return {
    user,
    stats: {
      totalTrips,
      confirmedTrips,
      pendingTrips,
      upcomingTrips,
      unreadNotifications: recentNotifications.filter((item) => !item.readAt).length,
    },
    nextTrip,
    bookings,
    recentNotifications,
  }
}

export const updateMyProfile = async (userId, payload) => {
  const user = await User.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  }).select(profileSelect)

  if (!user) {
    const error = new Error('User not found')
    error.status = 404
    throw error
  }

  return user
}
