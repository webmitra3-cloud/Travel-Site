import * as notificationService from './notification.service.js'

export const listMyNotifications = async (req, res, next) => {
  try {
    const items = await notificationService.listMyNotifications(req.user.id)
    res.json(items)
  } catch (error) {
    next(error)
  }
}

export const markNotificationRead = async (req, res, next) => {
  try {
    const notification = await notificationService.markNotificationRead(
      req.params.id,
      req.user.id,
    )
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }
    return res.json(notification)
  } catch (error) {
    return next(error)
  }
}
