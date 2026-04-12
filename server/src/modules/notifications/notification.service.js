import Notification from './notification.model.js'

export const createNotification = async (payload) => Notification.create(payload)

export const listMyNotifications = async (userId) =>
  Notification.find({ user: userId, audienceRole: 'USER' })
    .populate({
      path: 'booking',
      select:
        'requestCode startDate status trekNameSnapshot assignedOwnerName assignedOwnerEmail assignedOwnerPhone',
    })
    .sort({ createdAt: -1 })
    .limit(50)

export const markNotificationRead = async (id, userId) =>
  Notification.findOneAndUpdate(
    { _id: id, user: userId, audienceRole: 'USER' },
    { readAt: new Date() },
    { new: true },
  ).populate({
    path: 'booking',
    select:
      'requestCode startDate status trekNameSnapshot assignedOwnerName assignedOwnerEmail assignedOwnerPhone',
  })
