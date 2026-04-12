import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import BookingConversation from '../components/BookingConversation.jsx'
import Loader from '../components/Loader.jsx'
import { useGetAdminUsersQuery, useGetDashboardSummaryQuery } from '../api/adminApi.js'
import {
  useGetAdminBookingsQuery,
  useUpdateAdminBookingMutation,
} from '../api/bookingApi.js'

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(value))
    : '-'

const initialCrmForm = {
  status: 'PENDING',
  paymentStatus: 'UNPAID',
  assignedOwnerName: '',
  assignedOwnerEmail: '',
  assignedOwnerPhone: '',
  crmReference: '',
  meetingPoint: '',
  pickupLocation: '',
  latestUpdate: '',
  adminNotes: '',
}

const buildCrmForm = (booking) => ({
  status: booking.status || 'PENDING',
  paymentStatus: booking.paymentStatus || 'UNPAID',
  assignedOwnerName: booking.assignedOwnerName || '',
  assignedOwnerEmail: booking.assignedOwnerEmail || '',
  assignedOwnerPhone: booking.assignedOwnerPhone || '',
  crmReference: booking.crmReference || '',
  meetingPoint: booking.meetingPoint || '',
  pickupLocation: booking.pickupLocation || '',
  latestUpdate: booking.latestUpdate || '',
  adminNotes: booking.adminNotes || '',
})

function AdminDashboard() {
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const authUser = useSelector((state) => state.auth.user)
  const { data: dashboard, isLoading } = useGetDashboardSummaryQuery()
  const { data: usersData } = useGetAdminUsersQuery({ limit: 12 })
  const { data: bookingsData } = useGetAdminBookingsQuery({ limit: 20 })
  const [updateAdminBooking, { isLoading: savingBooking }] =
    useUpdateAdminBookingMutation()
  const [selectedBookingId, setSelectedBookingId] = useState(null)

  const bookingItems = bookingsData?.items
  const userItems = usersData?.items
  const bookings = useMemo(() => (Array.isArray(bookingItems) ? bookingItems : []), [bookingItems])
  const users = useMemo(() => (Array.isArray(userItems) ? userItems : []), [userItems])
  const selectedBooking =
    bookings.find((item) => item._id === selectedBookingId) || bookings[0] || null
  const crmForm = selectedBooking ? buildCrmForm(selectedBooking) : initialCrmForm
  const activity = dashboard?.charts?.monthlyActivity || []
  const statusBreakdown = dashboard?.charts?.statusBreakdown || []
  const metrics = dashboard?.metrics || {
    totalUsers: 0,
    totalBookings: 0,
    confirmedTrips: 0,
    pendingTrips: 0,
    cancelledTrips: 0,
    paidTrips: 0,
    unreadNotifications: 0,
    totalInquiries: 0,
  }

  const maxChartValue =
    Math.max(
      ...activity.flatMap((item) => [item.requests || 0, item.confirmations || 0, item.users || 0]),
      1,
    ) || 1

  const handleSaveBooking = async (event) => {
    event.preventDefault()
    if (!selectedBooking?._id) return
    const formData = new FormData(event.currentTarget)
    const payload = {
      status: String(formData.get('status') || 'PENDING'),
      paymentStatus: String(formData.get('paymentStatus') || 'UNPAID'),
      assignedOwnerName: String(formData.get('assignedOwnerName') || ''),
      assignedOwnerEmail: String(formData.get('assignedOwnerEmail') || ''),
      assignedOwnerPhone: String(formData.get('assignedOwnerPhone') || ''),
      crmReference: String(formData.get('crmReference') || ''),
      meetingPoint: String(formData.get('meetingPoint') || ''),
      pickupLocation: String(formData.get('pickupLocation') || ''),
      latestUpdate: String(formData.get('latestUpdate') || ''),
      adminNotes: String(formData.get('adminNotes') || ''),
    }
    const updated = await updateAdminBooking({ id: selectedBooking._id, ...payload }).unwrap()
    setSelectedBookingId(updated._id)
  }

  if (isLoading) {
    return (
      <div className="admin-shell flex min-h-screen items-center justify-center">
        <Loader label="Loading admin dashboard..." />
      </div>
    )
  }

  return (
    <div className="admin-shell">
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-brand">
            <span className="admin-brand-title">Everest Encounter CRM</span>
            <span className="admin-brand-sub">Admin Control Center</span>
          </div>
          <nav className="admin-nav">
            <a href="#overview" className="admin-nav-link active">
              <span>Overview</span>
              <span>{metrics.totalBookings}</span>
            </a>
            <a href="#requests" className="admin-nav-link">
              <span>Trip Requests</span>
              <span>{metrics.pendingTrips}</span>
            </a>
            <a href="#travelers" className="admin-nav-link">
              <span>Travelers</span>
              <span>{metrics.totalUsers}</span>
            </a>
            <a href="#crm" className="admin-nav-link">
              <span>CRM Editor</span>
              <span>{selectedBooking ? 'Live' : '-'}</span>
            </a>
          </nav>
          <div className="mt-8 space-y-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
              Quick Actions
            </p>
            <a
              href={`${apiBase}/admin/dashboard/export/pdf`}
              className="admin-button flex w-full items-center justify-center"
              target="_blank"
              rel="noreferrer"
            >
              Export Users + Trips PDF
            </a>
            <Link
              to="/"
              className="admin-button-secondary flex w-full items-center justify-center"
            >
              Open Public Site
            </Link>
          </div>
        </aside>

        <main className="admin-main">
          <header className="admin-topbar" id="overview">
            <div>
              <p className="admin-topbar-sub">Premium admin panel</p>
              <h1 className="admin-topbar-title">
                Dashboard for users, trip confirmations, CRM data, and exports
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="admin-pill">Admin: {authUser?.name || 'Administrator'}</span>
              <span className="admin-pill">Unread alerts: {metrics.unreadNotifications}</span>
            </div>
          </header>

          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Total Users', metrics.totalUsers],
              ['Trip Requests', metrics.totalBookings],
              ['Trips Confirmed', metrics.confirmedTrips],
              ['Trips Pending', metrics.pendingTrips],
            ].map(([label, value]) => (
              <article key={label} className="admin-card p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
                <p className="mt-3 text-4xl font-semibold text-ink">{value}</p>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="admin-card p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="section-eyebrow">Graph View</p>
                  <h2 className="mt-3 font-display text-3xl text-ink">
                    Booking, confirmation, and user activity
                  </h2>
                </div>
                <span className="admin-pill">6-month trend</span>
              </div>
              <div className="mt-8 grid grid-cols-6 gap-3">
                {activity.map((item) => (
                  <div key={item.key} className="flex flex-col items-center gap-3">
                    <div className="flex h-52 items-end gap-1">
                      <div
                        className="w-4 rounded-t-full bg-blue-600"
                        style={{ height: `${((item.requests || 0) / maxChartValue) * 100}%` }}
                        title={`Requests: ${item.requests || 0}`}
                      />
                      <div
                        className="w-4 rounded-t-full bg-emerald-500"
                        style={{
                          height: `${((item.confirmations || 0) / maxChartValue) * 100}%`,
                        }}
                        title={`Confirmed: ${item.confirmations || 0}`}
                      />
                      <div
                        className="w-4 rounded-t-full bg-amber-400"
                        style={{ height: `${((item.users || 0) / maxChartValue) * 100}%` }}
                        title={`Users: ${item.users || 0}`}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.requests || 0}/{item.confirmations || 0}/{item.users || 0}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-card p-6">
              <p className="section-eyebrow">Status Summary</p>
              <h2 className="mt-3 font-display text-3xl text-ink">Trip pipeline</h2>
              <div className="mt-6 space-y-4">
                {statusBreakdown.map((item) => {
                  const share = metrics.totalBookings
                    ? Math.round((item.value / metrics.totalBookings) * 100)
                    : 0
                  return (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                        <span>{item.label}</span>
                        <span>{item.value}</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[linear-gradient(90deg,#1f4f78,#3b82f6)]"
                          style={{ width: `${share}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-8 grid gap-3">
                <article className="admin-card-soft p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-blue-700">
                    Paid Trips
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-ink">{metrics.paidTrips}</p>
                </article>
                <article className="admin-card-soft p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-blue-700">
                    Inquiries Logged
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-ink">
                    {metrics.totalInquiries}
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-6 2xl:grid-cols-[1.12fr_0.88fr]" id="requests">
            <div className="admin-card overflow-hidden p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="section-eyebrow">Trip Requests</p>
                  <h2 className="mt-3 font-display text-3xl text-ink">
                    Confirm, update, and track each request
                  </h2>
                </div>
                <span className="admin-pill">Click a row to edit CRM fields</span>
              </div>
              <div className="mt-6 overflow-x-auto">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Trip</th>
                      <th>Traveler</th>
                      <th>Status</th>
                      <th>Departure</th>
                      <th>Owner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr
                        key={booking._id}
                        className={booking._id === selectedBooking?._id ? 'bg-blue-50/70' : ''}
                        onClick={() => setSelectedBookingId(booking._id)}
                      >
                        <td>
                          <p className="font-semibold text-ink">
                            {booking.trek?.name || booking.trekNameSnapshot}
                          </p>
                          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                            {booking.requestCode}
                          </p>
                        </td>
                        <td>
                          <p>{booking.user?.name || booking.contactName}</p>
                          <p className="mt-1 text-xs text-slate-400">{booking.user?.email}</p>
                        </td>
                        <td>
                          <span
                            className={`admin-badge ${
                              booking.status === 'CONFIRMED'
                                ? 'success'
                                : booking.status === 'PENDING'
                                  ? 'warning'
                                  : 'info'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td>{formatDate(booking.startDate)}</td>
                        <td>{booking.assignedOwnerName || 'Unassigned'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <form
              key={selectedBooking?._id || 'crm-empty'}
              className="admin-card p-6"
              id="crm"
              onSubmit={handleSaveBooking}
            >
              <p className="section-eyebrow">CRM Editor</p>
              <h2 className="mt-3 font-display text-3xl text-ink">
                Push trip data into the user profile
              </h2>
              {selectedBooking ? (
                <>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Editing {selectedBooking.trek?.name || selectedBooking.trekNameSnapshot} for{' '}
                    {selectedBooking.user?.name || selectedBooking.contactName}.
                  </p>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Status
                      </span>
                      <select
                        name="status"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.status}
                      >
                        <option value="PENDING">Pending</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Payment Status
                      </span>
                      <select
                        name="paymentStatus"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.paymentStatus}
                      >
                        <option value="UNPAID">Unpaid</option>
                        <option value="PROCESSING">Processing</option>
                        <option value="PAID">Paid</option>
                        <option value="FAILED">Failed</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Assigned Owner
                      </span>
                      <input
                        name="assignedOwnerName"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.assignedOwnerName}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Owner Email
                      </span>
                      <input
                        name="assignedOwnerEmail"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.assignedOwnerEmail}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Owner Phone
                      </span>
                      <input
                        name="assignedOwnerPhone"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.assignedOwnerPhone}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        CRM Reference
                      </span>
                      <input
                        name="crmReference"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.crmReference}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Meeting Point
                      </span>
                      <input
                        name="meetingPoint"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.meetingPoint}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Pickup Location
                      </span>
                      <input
                        name="pickupLocation"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.pickupLocation}
                      />
                    </label>
                    <label className="block md:col-span-2">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Latest User-Facing Update
                      </span>
                      <textarea
                        name="latestUpdate"
                        rows="3"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.latestUpdate}
                      />
                    </label>
                    <label className="block md:col-span-2">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        Admin Notes
                      </span>
                      <textarea
                        name="adminNotes"
                        rows="4"
                        className="admin-input mt-2 w-full"
                        defaultValue={crmForm.adminNotes}
                      />
                    </label>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-7 text-slate-500">
                      When you set the status to confirmed, the user receives in-app
                      notification data immediately and email notifications when configured.
                    </p>
                    <button type="submit" className="admin-button" disabled={savingBooking}>
                      {savingBooking ? 'Saving...' : 'Save CRM Changes'}
                    </button>
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm text-slate-500">
                  Select a booking row first to manage its CRM details.
                </p>
              )}
            </form>
          </section>

          <section className="mt-6 grid gap-6 2xl:grid-cols-[1fr_1fr]" id="travelers">
            <div className="admin-card p-6">
              <p className="section-eyebrow">Traveler Data</p>
              <h2 className="mt-3 font-display text-3xl text-ink">
                Latest registered users
              </h2>
              <div className="mt-6 space-y-3">
                {users.map((user) => (
                  <article
                    key={user._id}
                    className="rounded-3xl border border-slate-200 bg-white px-4 py-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-ink">{user.name}</p>
                        <p className="mt-1 text-sm text-slate-600">{user.email}</p>
                      </div>
                      <span className="admin-badge info">{user.role}</span>
                    </div>
                    <div className="mt-3 grid gap-2 text-sm text-slate-500 md:grid-cols-3">
                      <p>Phone: {user.phone || '-'}</p>
                      <p>Country: {user.country || '-'}</p>
                      <p>Joined: {formatDate(user.createdAt)}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <BookingConversation
              bookingId={selectedBooking?._id}
              title="Chat With Traveler"
              subtitle="Reply to the traveler from the CRM panel. The new message will appear in the user profile."
              placeholder="Share owner contact, confirmation details, or preparation advice..."
            />
          </section>
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
