import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import BookingConversation from '../components/BookingConversation.jsx'
import Loader from '../components/Loader.jsx'
import {
  useGetMyNotificationsQuery,
  useGetMyProfileQuery,
  useMarkNotificationReadMutation,
  useUpdateMyProfileMutation,
} from '../api/profileApi.js'

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(value))
    : 'Not scheduled'

const getDaysRemaining = (value) => {
  if (!value) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tripDate = new Date(value)
  tripDate.setHours(0, 0, 0, 0)
  return Math.ceil((tripDate - today) / (1000 * 60 * 60 * 24))
}

const buildProfileForm = (user) => ({
  name: user?.name || '',
  phone: user?.phone || '',
  country: user?.country || '',
  bio: user?.bio || '',
  preferredContactMethod: user?.preferredContactMethod || 'EMAIL',
  notificationPreferences: {
    email: user?.notificationPreferences?.email ?? true,
    sms: user?.notificationPreferences?.sms ?? false,
    tripReminders: user?.notificationPreferences?.tripReminders ?? true,
    marketing: user?.notificationPreferences?.marketing ?? false,
  },
})

function Profile() {
  const authUser = useSelector((state) => state.auth.user)
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const { data, isLoading } = useGetMyProfileQuery()
  const { data: notifications = [] } = useGetMyNotificationsQuery()
  const [updateMyProfile, { isLoading: savingProfile }] = useUpdateMyProfileMutation()
  const [markNotificationRead] = useMarkNotificationReadMutation()
  const [selectedBookingId, setSelectedBookingId] = useState(null)

  const bookingItems = data?.bookings
  const bookings = useMemo(() => (Array.isArray(bookingItems) ? bookingItems : []), [bookingItems])
  const nextTrip = data?.nextTrip
  const stats = data?.stats || {
    totalTrips: 0,
    confirmedTrips: 0,
    pendingTrips: 0,
    upcomingTrips: 0,
    unreadNotifications: 0,
  }
  const profileUser = data?.user || authUser
  const selectedBooking =
    bookings.find((item) => item._id === selectedBookingId) || bookings[0] || null
  const form = buildProfileForm(profileUser)

  const handleSaveProfile = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    await updateMyProfile({
      name: String(formData.get('name') || ''),
      phone: String(formData.get('phone') || ''),
      country: String(formData.get('country') || ''),
      bio: String(formData.get('bio') || ''),
      preferredContactMethod: String(formData.get('preferredContactMethod') || 'EMAIL'),
      notificationPreferences: {
        email: formData.get('notificationEmail') === 'on',
        sms: formData.get('notificationSms') === 'on',
        tripReminders: formData.get('notificationTripReminders') === 'on',
        marketing: formData.get('notificationMarketing') === 'on',
      },
    }).unwrap()
  }

  if (isLoading) {
    return (
      <div className="container-shell py-16">
        <Loader label="Loading profile workspace..." />
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f1e7_0%,#fbf8f2_42%,#eef3f8_100%)] pb-16">
      <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top_left,rgba(31,79,120,0.22),transparent_42%),radial-gradient(circle_at_top_right,rgba(199,145,63,0.18),transparent_36%)]" />
      <div className="container-shell relative pt-12">
        <section className="rounded-[34px] border border-white/70 bg-white/80 p-8 shadow-[0_30px_80px_-55px_rgba(15,23,42,0.45)] backdrop-blur">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="section-eyebrow">Traveler Workspace</p>
              <h1 className="mt-4 font-display text-5xl leading-tight text-ink">
                {profileUser?.name || 'Traveler'}, your trips now live in one place.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
                Review requested trips, see confirmation updates from admin, manage
                your profile details, and chat directly with the trip owner.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Trips Requested', value: stats.totalTrips },
                  { label: 'Trips Confirmed', value: stats.confirmedTrips },
                  { label: 'Upcoming Trips', value: stats.upcomingTrips },
                  { label: 'Unread Alerts', value: notifications.filter((item) => !item.readAt).length },
                ].map((item) => (
                  <article
                    key={item.label}
                    className="rounded-[28px] border border-stone-200 bg-white px-5 py-5 shadow-[0_20px_40px_-35px_rgba(15,23,42,0.45)]"
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-3 font-display text-4xl text-ink">{item.value}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-[linear-gradient(180deg,#14324d_0%,#1f4f78_100%)] p-6 text-white shadow-[0_26px_70px_-40px_rgba(15,23,42,0.65)]">
              <p className="text-xs uppercase tracking-[0.24em] text-amber-200">
                Next Confirmed Trip
              </p>
              {nextTrip ? (
                <>
                  <h2 className="mt-4 font-display text-3xl">
                    {nextTrip.trek?.name || nextTrip.trekNameSnapshot || 'Custom Trip'}
                  </h2>
                  <div className="mt-5 space-y-3 text-sm text-white/85">
                    <p>Request code: {nextTrip.requestCode}</p>
                    <p>Departure: {formatDate(nextTrip.startDate)}</p>
                    <p>Group size: {nextTrip.groupSize}</p>
                    <p>
                      Days remaining:{' '}
                      {Math.max(getDaysRemaining(nextTrip.startDate) || 0, 0)}
                    </p>
                    <p>Owner: {nextTrip.assignedOwnerName || 'Assigned after confirmation'}</p>
                  </div>
                  <a
                    href={`${apiBase}/bookings/${nextTrip._id}/invoice`}
                    className="travel-button-outline mt-8"
                  >
                    Download Invoice
                  </a>
                </>
              ) : (
                <p className="mt-4 text-sm leading-7 text-white/80">
                  No confirmed trip yet. Once admin approves a request, the trip will
                  appear here with owner contact details and notifications.
                </p>
              )}
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1.15fr_0.95fr]">
          <section className="space-y-6">
            <div className="rounded-[30px] border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_-45px_rgba(15,23,42,0.45)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="section-eyebrow">Requested Trips</p>
                  <h2 className="mt-3 font-display text-3xl text-ink">
                    All trip requests and CRM details
                  </h2>
                </div>
                <span className="travel-badge">{stats.pendingTrips} pending review</span>
              </div>

              <div className="mt-6 grid gap-4">
                {bookings.map((booking) => {
                  const daysRemaining = getDaysRemaining(booking.startDate)
                  const isSelected = booking._id === selectedBooking?._id
                  return (
                    <article
                      key={booking._id}
                      className={`rounded-[28px] border p-5 transition ${
                        isSelected
                          ? 'border-blue-400 bg-blue-50/70 shadow-[0_20px_55px_-45px_rgba(37,99,235,0.65)]'
                          : 'border-stone-200 bg-white hover:border-blue-200 hover:bg-blue-50/30'
                      }`}
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                            {booking.requestCode}
                          </p>
                          <h3 className="mt-2 font-display text-2xl text-ink">
                            {booking.trek?.name || booking.trekNameSnapshot || 'Custom Trip'}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600">
                            Departure {formatDate(booking.startDate)} | Group {booking.groupSize}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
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
                          <button
                            type="button"
                            className="admin-button-secondary"
                            onClick={() => setSelectedBookingId(booking._id)}
                          >
                            Open Chat
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 grid gap-3 md:grid-cols-2">
                        <div className="rounded-3xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-slate-700">
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                            Owner / CRM Details
                          </p>
                          <p className="mt-2">{booking.assignedOwnerName || 'Pending assignment'}</p>
                          <p>{booking.assignedOwnerEmail || 'Will appear after confirmation'}</p>
                          <p>{booking.assignedOwnerPhone || 'Add phone in profile to prepare mobile alerts'}</p>
                        </div>
                        <div className="rounded-3xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-slate-700">
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                            Latest Trip Update
                          </p>
                          <p className="mt-2">{booking.latestUpdate || 'No update yet.'}</p>
                          <p className="mt-2 text-slate-500">
                            {daysRemaining !== null
                              ? `${Math.max(daysRemaining, 0)} day(s) remaining`
                              : 'Date to be confirmed'}
                          </p>
                        </div>
                      </div>

                      {booking.adminNotes && (
                        <div className="mt-4 rounded-3xl border border-blue-100 bg-blue-50/80 px-4 py-4 text-sm leading-7 text-slate-700">
                          <p className="text-xs uppercase tracking-[0.2em] text-blue-700">
                            Admin Notes
                          </p>
                          <p className="mt-2">{booking.adminNotes}</p>
                        </div>
                      )}
                    </article>
                  )
                })}
                {bookings.length === 0 && (
                  <div className="rounded-[28px] border border-dashed border-slate-300 px-6 py-10 text-sm text-slate-500">
                    No trip request found yet. Book a trek first and your request will
                    appear here automatically.
                  </div>
                )}
              </div>
            </div>

            <BookingConversation
              bookingId={selectedBooking?._id}
              title={
                selectedBooking
                  ? `Chat about ${selectedBooking.trek?.name || selectedBooking.trekNameSnapshot || 'your trip'}`
                  : 'Trip Chat'
              }
              subtitle="Talk directly with the trip owner once the booking is under review or confirmed."
              placeholder="Ask about owner contact, meeting point, payment, or route details..."
            />
          </section>

          <section className="space-y-6">
            <div className="rounded-[30px] border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_-45px_rgba(15,23,42,0.45)]">
              <p className="section-eyebrow">Notifications</p>
              <h2 className="mt-3 font-display text-3xl text-ink">
                Confirmation, reminders, and updates
              </h2>
              <div className="mt-6 space-y-3">
                {notifications.map((item) => (
                  <article
                    key={item._id}
                    className={`rounded-[26px] border px-4 py-4 ${
                      item.readAt ? 'border-stone-200 bg-stone-50' : 'border-blue-200 bg-blue-50/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-600">{item.message}</p>
                        <div className="mt-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-slate-400">
                          <span>{item.kind.replaceAll('_', ' ')}</span>
                          <span>Email {item.emailStatus}</span>
                          <span>{formatDate(item.createdAt)}</span>
                        </div>
                      </div>
                      {!item.readAt && (
                        <button
                          type="button"
                          className="admin-button-secondary"
                          onClick={() => markNotificationRead(item._id)}
                        >
                          Mark Read
                        </button>
                      )}
                    </div>
                  </article>
                ))}
                {notifications.length === 0 && (
                  <div className="rounded-[26px] border border-dashed border-slate-300 px-4 py-8 text-sm text-slate-500">
                    Notifications will appear here after a trip request, trip confirmation,
                    admin update, or reminder trigger.
                  </div>
                )}
              </div>
            </div>

            <form
              key={profileUser?._id || 'profile-form'}
              onSubmit={handleSaveProfile}
              className="rounded-[30px] border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_-45px_rgba(15,23,42,0.45)]"
            >
              <p className="section-eyebrow">Profile Settings</p>
              <h2 className="mt-3 font-display text-3xl text-ink">
                Contact details and alert preferences
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">Name</span>
                  <input
                    name="name"
                    className="travel-input mt-2"
                    defaultValue={form.name}
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Mobile Number
                  </span>
                  <input
                    name="phone"
                    className="travel-input mt-2"
                    defaultValue={form.phone}
                    placeholder="+977 98xxxxxxx"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Country
                  </span>
                  <input
                    name="country"
                    className="travel-input mt-2"
                    defaultValue={form.country}
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Preferred Contact
                  </span>
                  <select
                    name="preferredContactMethod"
                    className="travel-select mt-2"
                    defaultValue={form.preferredContactMethod}
                  >
                    <option value="EMAIL">Email</option>
                    <option value="SMS">SMS</option>
                    <option value="BOTH">Both</option>
                  </select>
                </label>
                <label className="block md:col-span-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Bio / Travel Notes
                  </span>
                  <textarea
                    name="bio"
                    rows="4"
                    className="travel-input mt-2"
                    defaultValue={form.bio}
                    placeholder="Add any travel preferences, health notes, or communication details."
                  />
                </label>
              </div>

              <div className="mt-6 grid gap-3">
                {[
                  ['notificationEmail', 'email', 'Email confirmations'],
                  ['notificationSms', 'sms', 'SMS-ready mobile notifications'],
                  ['notificationTripReminders', 'tripReminders', 'Trip reminder alerts'],
                  ['notificationMarketing', 'marketing', 'Promotional emails'],
                ].map(([inputName, preferenceKey, label]) => (
                  <label
                    key={inputName}
                    className="flex items-center justify-between rounded-3xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-slate-700"
                  >
                    <span>{label}</span>
                    <input
                      name={inputName}
                      type="checkbox"
                      defaultChecked={form.notificationPreferences[preferenceKey]}
                      className="h-4 w-4 accent-blue-600"
                    />
                  </label>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-7 text-slate-500">
                  Add your mobile number here so confirmed-trip contact and reminder
                  preferences are stored in your account.
                </p>
                <button type="submit" className="travel-button" disabled={savingProfile}>
                  {savingProfile ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Profile
