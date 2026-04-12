import Booking from '../bookings/booking.model.js'
import User from '../users/user.model.js'
import Inquiry from '../inquiries/inquiry.model.js'
import Notification from '../notifications/notification.model.js'
import Trek from '../treks/trek.model.js'
import Region from '../regions/region.model.js'
import HeroSlide from '../hero/hero.model.js'
import Gallery from '../gallery/gallery.model.js'
import Review from '../reviews/review.model.js'
import { buildSimplePdf } from '../../utils/pdf.js'

const monthLabel = (date) =>
  new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date)

const buildRecentMonthSeries = (rawCounts = []) => {
  const now = new Date()
  const buckets = Array.from({ length: 6 }, (_, offset) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - offset), 1)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    return {
      key,
      label: monthLabel(date),
      requests: 0,
      confirmations: 0,
      users: 0,
    }
  })

  rawCounts.forEach((item) => {
    const target = buckets.find((entry) => entry.key === item.key)
    if (!target) return
    if (item.type === 'REQUESTS') target.requests = item.count
    if (item.type === 'CONFIRMATIONS') target.confirmations = item.count
    if (item.type === 'USERS') target.users = item.count
  })

  return buckets
}

const mapBookingLine = (booking) =>
  [
    booking.requestCode || booking._id?.toString(),
    booking.trek?.name || booking.trekNameSnapshot || 'Custom Trip',
    booking.user?.name || 'Traveler',
    booking.status,
    booking.startDate?.toISOString?.().slice(0, 10) || '',
  ].join(' | ')

const formatRelativeTime = (value) => {
  if (!value) return ''
  const date = new Date(value)
  const diffMs = date.getTime() - Date.now()
  const diffMinutes = Math.round(diffMs / (1000 * 60))
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

  if (Math.abs(diffMinutes) < 60) {
    return formatter.format(diffMinutes, 'minute')
  }

  const diffHours = Math.round(diffMinutes / 60)
  if (Math.abs(diffHours) < 24) {
    return formatter.format(diffHours, 'hour')
  }

  const diffDays = Math.round(diffHours / 24)
  if (Math.abs(diffDays) < 30) {
    return formatter.format(diffDays, 'day')
  }

  const diffMonths = Math.round(diffDays / 30)
  return formatter.format(diffMonths, 'month')
}

const buildRecentActivity = ({
  recentBookings = [],
  recentInquiries = [],
  recentTreks = [],
  recentHeroSlides = [],
  recentGalleryItems = [],
  recentReviews = [],
}) =>
  [
    ...recentBookings.map((booking) => ({
      title: `Booking ${booking.requestCode || booking._id?.toString()} received`,
      detail: `${booking.user?.name || booking.contactName || 'Traveler'} requested ${
        booking.trek?.name || booking.trekNameSnapshot || 'a trip'
      }.`,
      time: formatRelativeTime(booking.createdAt),
      type: 'Booking',
      createdAt: booking.createdAt,
    })),
    ...recentInquiries.map((inquiry) => ({
      title: `Inquiry from ${inquiry.name || inquiry.email || 'traveler'}`,
      detail: inquiry.subject || inquiry.message || 'New inquiry received.',
      time: formatRelativeTime(inquiry.createdAt),
      type: 'Inquiry',
      createdAt: inquiry.createdAt,
    })),
    ...recentTreks.map((trek) => ({
      title: 'Trek saved',
      detail: trek.name,
      time: formatRelativeTime(trek.updatedAt || trek.createdAt),
      type: 'Content',
      createdAt: trek.updatedAt || trek.createdAt,
    })),
    ...recentHeroSlides.map((slide) => ({
      title: 'Hero slide updated',
      detail: slide.title,
      time: formatRelativeTime(slide.updatedAt || slide.createdAt),
      type: 'Hero',
      createdAt: slide.updatedAt || slide.createdAt,
    })),
    ...recentGalleryItems.map((item) => ({
      title: 'Gallery image saved',
      detail: item.title,
      time: formatRelativeTime(item.updatedAt || item.createdAt),
      type: 'Gallery',
      createdAt: item.updatedAt || item.createdAt,
    })),
    ...recentReviews.map((review) => ({
      title: 'New review submitted',
      detail: `${review.user?.name || 'Traveler'} rated ${
        review.trek?.name || 'a trek'
      } ${review.rating}/5.`,
      time: formatRelativeTime(review.createdAt),
      type: 'Review',
      createdAt: review.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8)
    .map(({ createdAt, ...item }) => item)

export const getDashboardSummary = async () => {
  const [
    totalUsers,
    totalBookings,
    totalTreks,
    totalRegions,
    totalHeroSlides,
    activeHeroSlides,
    totalGalleryItems,
    totalReviews,
    confirmedTrips,
    pendingTrips,
    cancelledTrips,
    paidTrips,
    unreadNotifications,
    totalInquiries,
    recentUsers,
    recentBookings,
    recentInquiries,
    recentTreks,
    recentHeroSlides,
    recentGalleryItems,
    recentReviews,
    requestSeries,
    confirmationSeries,
    userSeries,
  ] = await Promise.all([
    User.countDocuments(),
    Booking.countDocuments(),
    Trek.countDocuments(),
    Region.countDocuments(),
    HeroSlide.countDocuments(),
    HeroSlide.countDocuments({ isActive: true }),
    Gallery.countDocuments(),
    Review.countDocuments(),
    Booking.countDocuments({ status: 'CONFIRMED' }),
    Booking.countDocuments({ status: 'PENDING' }),
    Booking.countDocuments({ status: 'CANCELLED' }),
    Booking.countDocuments({ paymentStatus: 'PAID' }),
    Notification.countDocuments({ audienceRole: 'USER', readAt: null }),
    Inquiry.countDocuments(),
    User.find()
      .select('_id name email phone country role createdAt')
      .sort({ createdAt: -1 })
      .limit(8),
    Booking.find()
      .populate('user', 'name email phone')
      .populate('trek', 'name')
      .sort({ createdAt: -1 })
      .limit(10),
    Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(6),
    Trek.find()
      .select('_id name difficulty days price isActive updatedAt createdAt')
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(6),
    HeroSlide.find()
      .select('_id title isActive image updatedAt createdAt')
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(6),
    Gallery.find()
      .select('_id title category image isFeatured updatedAt createdAt')
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(6),
    Review.find()
      .populate('user', 'name')
      .populate('trek', 'name')
      .sort({ createdAt: -1 })
      .limit(6),
    Booking.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
    ]),
    Booking.aggregate([
      { $match: { status: 'CONFIRMED' } },
      {
        $group: {
          _id: {
            year: { $year: '$updatedAt' },
            month: { $month: '$updatedAt' },
          },
          count: { $sum: 1 },
        },
      },
    ]),
    User.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
    ]),
  ])

  const chartSeries = buildRecentMonthSeries([
    ...requestSeries.map((item) => ({
      key: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
      count: item.count,
      type: 'REQUESTS',
    })),
    ...confirmationSeries.map((item) => ({
      key: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
      count: item.count,
      type: 'CONFIRMATIONS',
    })),
    ...userSeries.map((item) => ({
      key: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
      count: item.count,
      type: 'USERS',
    })),
  ])

  const recentActivity = buildRecentActivity({
    recentBookings,
    recentInquiries,
    recentTreks,
    recentHeroSlides,
    recentGalleryItems,
    recentReviews,
  })

  return {
    metrics: {
      totalUsers,
      totalBookings,
      totalTreks,
      totalRegions,
      totalHeroSlides,
      activeHeroSlides,
      totalGalleryItems,
      totalReviews,
      confirmedTrips,
      pendingTrips,
      cancelledTrips,
      paidTrips,
      unreadNotifications,
      totalInquiries,
    },
    charts: {
      monthlyActivity: chartSeries,
      statusBreakdown: [
        { label: 'Confirmed', value: confirmedTrips },
        { label: 'Pending', value: pendingTrips },
        { label: 'Cancelled', value: cancelledTrips },
        {
          label: 'Completed',
          value: Math.max(totalBookings - confirmedTrips - pendingTrips - cancelledTrips, 0),
        },
      ],
    },
    recentUsers,
    recentBookings,
    recentInquiries,
    recentTreks,
    recentHeroSlides,
    recentGalleryItems,
    recentReviews,
    recentActivity,
  }
}

export const listUsers = async ({ page = 1, limit = 20 }) => {
  const skip = (Number(page) - 1) * Number(limit)
  const [items, total] = await Promise.all([
    User.find()
      .select(
        '_id name email phone country role preferredContactMethod notificationPreferences createdAt',
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    User.countDocuments(),
  ])

  return { items, total, page: Number(page), limit: Number(limit) }
}

export const exportTripsPdf = async () => {
  const [summary, users, bookings] = await Promise.all([
    getDashboardSummary(),
    User.find()
      .select('name email phone country role createdAt')
      .sort({ createdAt: -1 })
      .limit(20),
    Booking.find()
      .populate('user', 'name email')
      .populate('trek', 'name')
      .sort({ createdAt: -1 })
      .limit(30),
  ])

  const lines = [
    'Everest Encounter CRM Export',
    `Generated: ${new Date().toISOString().slice(0, 19).replace('T', ' ')}`,
    '',
    'Summary',
    `Total users: ${summary.metrics.totalUsers}`,
    `Total bookings: ${summary.metrics.totalBookings}`,
    `Confirmed trips: ${summary.metrics.confirmedTrips}`,
    `Pending trips: ${summary.metrics.pendingTrips}`,
    `Paid trips: ${summary.metrics.paidTrips}`,
    `Unread notifications: ${summary.metrics.unreadNotifications}`,
    '',
    'Latest users',
    ...users.map(
      (user) =>
        `${user.name} | ${user.email} | ${user.phone || '-'} | ${user.country || '-'} | ${user.role}`,
    ),
    '',
    'Latest bookings',
    ...bookings.map(mapBookingLine),
  ]

  return buildSimplePdf(lines)
}
