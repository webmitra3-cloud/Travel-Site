import { Link } from 'react-router-dom'
import { useGetDashboardSummaryQuery } from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PreviewCard from '../components/PreviewCard.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatCard from '../components/StatCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import DataTable from '../components/DataTable.jsx'
import {
  formatAdminCurrency,
  formatAdminDate,
  resolveAdminAsset,
} from '../utils/adminFormatters.js'

const buildMetricCards = (metrics = {}) => [
  {
    title: 'Total Treks',
    value: metrics.totalTreks || 0,
    delta: `${metrics.totalRegions || 0} regions linked`,
    icon: 'mountain',
    accent: 'from-sky-500/20 to-blue-500/10',
  },
  {
    title: 'Total Bookings',
    value: metrics.totalBookings || 0,
    delta: `${metrics.pendingTrips || 0} pending`,
    icon: 'calendar',
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    title: 'Inquiries',
    value: metrics.totalInquiries || 0,
    delta: `${metrics.unreadNotifications || 0} unread alerts`,
    icon: 'inbox',
    accent: 'from-amber-400/20 to-orange-400/10',
  },
  {
    title: 'Hero Slides',
    value: metrics.totalHeroSlides || 0,
    delta: `${metrics.activeHeroSlides || 0} active`,
    icon: 'sparkles',
    accent: 'from-fuchsia-500/20 to-violet-500/10',
  },
  {
    title: 'Gallery Items',
    value: metrics.totalGalleryItems || 0,
    delta: 'Live media library',
    icon: 'gallery',
    accent: 'from-cyan-500/20 to-sky-400/10',
  },
  {
    title: 'Reviews',
    value: metrics.totalReviews || 0,
    delta: 'Traveler-submitted only',
    icon: 'stars',
    accent: 'from-rose-500/20 to-pink-500/10',
  },
  {
    title: 'Users',
    value: metrics.totalUsers || 0,
    delta: `${metrics.paidTrips || 0} paid bookings`,
    icon: 'users',
    accent: 'from-indigo-500/20 to-sky-500/10',
  },
  {
    title: 'Trip Status',
    value: metrics.confirmedTrips || 0,
    delta: `${metrics.cancelledTrips || 0} cancelled`,
    icon: 'builder',
    accent: 'from-slate-400/20 to-slate-300/10',
  },
]

const getActivityTone = (type) => {
  if (type === 'Booking') return 'info'
  if (type === 'Inquiry') return 'warning'
  if (type === 'Review') return 'violet'
  return 'success'
}

function DashboardPage() {
  const { data, isLoading, error, refetch } = useGetDashboardSummaryQuery()

  if (isLoading) {
    return <Loader label="Loading dashboard data..." />
  }

  if (error) {
    return (
      <EmptyState
        title="Dashboard unavailable"
        description="The admin summary could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  const metrics = data?.metrics || {}
  const recentBookings = data?.recentBookings || []
  const recentInquiries = data?.recentInquiries || []
  const recentActivity = data?.recentActivity || []
  const recentContent = [
    ...(data?.recentTreks || []).map((item) => ({
      key: `trek-${item._id}`,
      title: item.name,
      description: `${item.days || 0} days / ${item.difficulty || 'Not set'}`,
      status: item.isActive ? 'Active' : 'Inactive',
      image: resolveAdminAsset(item.image),
    })),
    ...(data?.recentHeroSlides || []).map((item) => ({
      key: `hero-${item._id}`,
      title: item.title,
      description: item.isActive ? 'Active homepage slide' : 'Inactive homepage slide',
      status: item.isActive ? 'Active' : 'Inactive',
      image: resolveAdminAsset(item.image),
    })),
    ...(data?.recentGalleryItems || []).map((item) => ({
      key: `gallery-${item._id}`,
      title: item.title,
      description: item.category || 'Gallery item',
      status: item.isFeatured ? 'Featured' : 'Saved',
      image: resolveAdminAsset(item.image),
    })),
  ].slice(0, 6)

  const bookingRows = recentBookings.map((item) => ({
    _id: item._id,
    traveler: item.user?.name || item.contactName || 'Traveler',
    trip: item.trek?.name || item.trekNameSnapshot || 'Custom trip',
    date: formatAdminDate(item.startDate),
    groupSize: item.groupSize || 1,
    amount: formatAdminCurrency(item.totalAmount),
    status: item.status,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Control Center"
        title="Real-time operations overview"
        description="All counts, queues, and content previews on this dashboard are sourced directly from live MongoDB collections."
        breadcrumbs={['Admin', 'Dashboard']}
        actions={
          <Link to="/admin/operations/bookings" className="admin-button">
            Open booking queue
          </Link>
        }
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {buildMetricCards(metrics).map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard
          title="Recent bookings"
          subtitle="Newest traveler requests saved in the booking collection."
          actions={<StatusBadge tone="info">{recentBookings.length} loaded</StatusBadge>}
        >
          {bookingRows.length === 0 ? (
            <EmptyState
              title="No bookings yet"
              description="Booking requests will appear here as soon as travelers submit them."
              actions={
                <Link to="/admin/operations/bookings" className="admin-button mt-6">
                  Open bookings
                </Link>
              }
            />
          ) : (
            <DataTable
              columns={[
                { key: 'traveler', label: 'Traveler' },
                { key: 'trip', label: 'Trip' },
                { key: 'date', label: 'Travel Date' },
                { key: 'groupSize', label: 'Group' },
                { key: 'amount', label: 'Amount' },
                { key: 'status', label: 'Status', type: 'status' },
              ]}
              rows={bookingRows}
            />
          )}
        </SectionCard>

        <SectionCard title="Recent activity" subtitle="Latest real records touching bookings, inquiries, and content.">
          {recentActivity.length === 0 ? (
            <EmptyState
              title="No recent activity"
              description="This feed will populate when new content, bookings, or inquiries are saved."
              actionLabel="Refresh"
              onAction={refetch}
            />
          ) : (
            <div className="space-y-3">
              {recentActivity.map((item, index) => (
                <article
                  key={`${item.title}-${item.time}-${index}`}
                  className="rounded-[26px] border border-slate-200 bg-white px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                    <StatusBadge tone={getActivityTone(item.type)}>{item.type}</StatusBadge>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                    {item.time}
                  </p>
                </article>
              ))}
            </div>
          )}
        </SectionCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard
          title="Recent inquiries"
          subtitle="Newest messages and trip requests received through the inquiry form."
          actions={
            <Link to="/admin/operations/messages" className="admin-button-secondary">
              Open inbox
            </Link>
          }
        >
          {recentInquiries.length === 0 ? (
            <EmptyState
              title="No inquiries yet"
              description="Inquiry records will appear here after travelers submit the public request forms."
              actions={
                <Link to="/admin/operations/preferred-dates" className="admin-button mt-6">
                  Review inquiry pages
                </Link>
              }
            />
          ) : (
            <div className="space-y-3">
              {recentInquiries.map((item) => (
                <article
                  key={item._id}
                  className="rounded-[28px] border border-slate-200 bg-white px-5 py-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-950">
                        {item.name || item.email || 'Traveler'}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.subject} / {formatAdminDate(item.createdAt)}
                      </p>
                    </div>
                    <StatusBadge tone={item.requestType === 'TRIP_REQUEST' ? 'warning' : 'info'}>
                      {item.requestType === 'TRIP_REQUEST' ? 'Trip request' : 'General'}
                    </StatusBadge>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.message}</p>
                </article>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard
          title="Latest saved content"
          subtitle="Newest trek, hero, and gallery records currently stored in the database."
        >
          {recentContent.length === 0 ? (
            <EmptyState
              title="No content saved yet"
              description="Create a trek, hero slide, or gallery item to populate the dashboard preview."
              actions={
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link to="/admin/content/treks" className="admin-button">
                    Add Trek
                  </Link>
                  <Link to="/admin/content/hero" className="admin-button-secondary">
                    Create Hero Slide
                  </Link>
                  <Link to="/admin/content/gallery" className="admin-button-secondary">
                    Upload Image
                  </Link>
                </div>
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {recentContent.map((item) => (
                <PreviewCard
                  key={item.key}
                  title={item.title}
                  description={item.description}
                  status={item.status}
                  image={item.image}
                />
              ))}
            </div>
          )}
        </SectionCard>
      </section>
    </div>
  )
}

export default DashboardPage
