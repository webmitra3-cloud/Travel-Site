import User from '../modules/users/user.model.js'
import { verifyAccessToken } from '../utils/jwt.js'

const getAccessToken = (req) => {
  const bearer = req.headers.authorization
  if (bearer?.startsWith('Bearer ')) {
    return bearer.slice(7)
  }
  return req.cookies?.accessToken || null
}

const authMiddleware = async (req, res, next) => {
  try {
    const token = getAccessToken(req)
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const decoded = verifyAccessToken(token)
    const user = await User.findById(decoded.id).select(
      '_id name email role isActive phone country bio avatar preferredContactMethod notificationPreferences',
    )

    if (!user || user.isActive === false) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      country: user.country || '',
      bio: user.bio || '',
      avatar: user.avatar || '',
      role: typeof user.role === 'string' ? user.role.toUpperCase() : user.role,
      preferredContactMethod: user.preferredContactMethod || 'EMAIL',
      notificationPreferences: user.notificationPreferences || {
        email: true,
        sms: false,
        tripReminders: true,
        marketing: false,
      },
    }

    return next()
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}

export default authMiddleware
