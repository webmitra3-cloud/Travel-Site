import { useMemo, useState } from 'react'
import {
  useGetAdminBookingsQuery,
  useUpdateAdminBookingMutation,
} from '../../api/bookingApi.js'
import Loader from '../../components/Loader.jsx'
import DrawerPanel from '../components/DrawerPanel.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import {
  formatAdminCurrency,
  formatAdminDate,
  formatAdminDateTime,
} from '../utils/adminFormatters.js'

const initialForm = {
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

const buildBookingForm = (booking) => ({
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

function BookingManagementPage() {
  const { data, isLoading, error, refetch } = useGetAdminBookingsQuery({ limit: 100 })
  const [updateBooking, { isLoading: isSaving }] = useUpdateAdminBookingMutation()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [paymentFilter, setPaymentFilter] = useState('ALL')
  const [selectedId, setSelectedId] = useState(null)

  const bookingItems = data?.items
  const bookings = useMemo(() => (Array.isArray(bookingItems) ? bookingItems : []), [bookingItems])
  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return bookings.filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false
      if (paymentFilter !== 'ALL' && item.paymentStatus !== paymentFilter) return false
      if (!query) return true
      return [
        item.requestCode,
        item.user?.name,
        item.user?.email,
        item.contactName,
        item.trek?.name,
        item.trekNameSnapshot,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    })
  }, [bookings, paymentFilter, search, statusFilter])

  const selectedBooking =
    filteredRows.find((item) => item._id === selectedId) || filteredRows[0] || null
  const formValues = selectedBooking ? buildBookingForm(selectedBooking) : initialForm

  const handleSubmit = async (event) => {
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
    const updated = await updateBooking({ id: selectedBooking._id, ...payload }).unwrap()
    setSelectedId(updated._id)
  }

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  if (isLoading) return <Loader label="Loading bookings..." />

  if (error) {
    return (
      <EmptyState
        title="Bookings unavailable"
        description="Booking records could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bookings & Inquiries"
        title="Booking request management"
        description="This queue is backed by the live booking collection. Search and filters work against actual saved records."
        breadcrumbs={['Admin', 'Operations', 'Booking Requests']}
      />

      <SectionCard title="Filters and queue" subtitle="Search and filter actual booking records.">
        <div className="grid gap-4 xl:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))]">
          <div className="admin-search">
            <input
              placeholder="Search traveler, trip, booking code"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <select
            className="admin-input"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="ALL">All status</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="COMPLETED">Completed</option>
          </select>
          <select
            className="admin-input"
            value={paymentFilter}
            onChange={(event) => setPaymentFilter(event.target.value)}
          >
            <option value="ALL">All payment status</option>
            <option value="UNPAID">Unpaid</option>
            <option value="PROCESSING">Processing</option>
            <option value="PAID">Paid</option>
            <option value="FAILED">Failed</option>
          </select>
          <button type="button" className="admin-button-secondary" onClick={() => refetch()}>
            Refresh
          </button>
        </div>
      </SectionCard>

      <div className="grid gap-6 2xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="Booking queue" subtitle="Select a booking to edit its CRM fields.">
          {filteredRows.length === 0 ? (
            <EmptyState
              title={bookings.length === 0 ? 'No bookings yet' : 'No matching bookings'}
              description={
                bookings.length === 0
                  ? 'Traveler booking requests will appear here.'
                  : 'Try a different search term or filter combination.'
              }
              actionLabel={bookings.length === 0 ? 'Refresh' : 'Clear Filters'}
              onAction={() => {
                if (bookings.length === 0) refetch()
                else {
                  setSearch('')
                  setStatusFilter('ALL')
                  setPaymentFilter('ALL')
                }
              }}
            />
          ) : (
            <div className="space-y-3">
              {filteredRows.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setSelectedId(item._id)}
                  className={`w-full rounded-[28px] border px-5 py-5 text-left transition ${
                    selectedBooking?._id === item._id
                      ? 'border-sky-300 bg-sky-50/70 shadow-[0_24px_55px_-40px_rgba(14,165,233,0.45)]'
                      : 'border-slate-200 bg-white hover:border-sky-200 hover:bg-sky-50/30'
                  }`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                        {item.requestCode || item._id}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-950">
                        {item.trek?.name || item.trekNameSnapshot || 'Custom trip'}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        {item.user?.name || item.contactName || 'Traveler'} /{' '}
                        {formatAdminDate(item.startDate)} / Group {item.groupSize || 1}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge tone={item.status === 'CONFIRMED' ? 'success' : 'warning'}>
                        {item.status}
                      </StatusBadge>
                      <StatusBadge tone={item.paymentStatus === 'PAID' ? 'success' : 'info'}>
                        {item.paymentStatus}
                      </StatusBadge>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
                    <span>{formatAdminCurrency(item.totalAmount)}</span>
                    <span>{item.latestUpdate || 'No update yet.'}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </SectionCard>

        {selectedBooking && (
          <DrawerPanel
            title={selectedBooking.trek?.name || selectedBooking.trekNameSnapshot || 'Booking'}
            subtitle={`Booking ${selectedBooking.requestCode || selectedBooking._id}`}
            footer={
              <div className="flex flex-wrap gap-3">
                <button type="submit" form="booking-crm-form" className="admin-button" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Update Booking'}
                </button>
                <a
                  href={`${apiBase}/bookings/${selectedBooking._id}/invoice`}
                  className="admin-button-secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Download Receipt
                </a>
              </div>
            }
          >
            <form
              key={selectedBooking._id}
              id="booking-crm-form"
              className="space-y-5"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="admin-field">
                  <span>Status</span>
                  <select
                    name="status"
                    className="admin-input"
                    defaultValue={formValues.status}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </label>
                <label className="admin-field">
                  <span>Payment status</span>
                  <select
                    name="paymentStatus"
                    className="admin-input"
                    defaultValue={formValues.paymentStatus}
                  >
                    <option value="UNPAID">Unpaid</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="PAID">Paid</option>
                    <option value="FAILED">Failed</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Traveler</p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {selectedBooking.user?.name || selectedBooking.contactName || 'Traveler'}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {selectedBooking.user?.email || 'No email saved'}
                  </p>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Trip details</p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {formatAdminDate(selectedBooking.startDate)}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Group size {selectedBooking.groupSize || 1}
                  </p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="admin-field">
                  <span>Assigned owner</span>
                  <input
                    name="assignedOwnerName"
                    defaultValue={formValues.assignedOwnerName}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Owner email</span>
                  <input
                    name="assignedOwnerEmail"
                    defaultValue={formValues.assignedOwnerEmail}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Owner phone</span>
                  <input
                    name="assignedOwnerPhone"
                    defaultValue={formValues.assignedOwnerPhone}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>CRM reference</span>
                  <input
                    name="crmReference"
                    defaultValue={formValues.crmReference}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Meeting point</span>
                  <input
                    name="meetingPoint"
                    defaultValue={formValues.meetingPoint}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Pickup location</span>
                  <input
                    name="pickupLocation"
                    defaultValue={formValues.pickupLocation}
                    className="admin-input"
                  />
                </label>
              </div>
              <label className="admin-field">
                <span>Latest traveler update</span>
                <textarea
                  rows="4"
                  name="latestUpdate"
                  defaultValue={formValues.latestUpdate}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Admin notes</span>
                <textarea
                  rows="5"
                  name="adminNotes"
                  defaultValue={formValues.adminNotes}
                  className="admin-input"
                />
              </label>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Saved</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">
                  Created {formatAdminDateTime(selectedBooking.createdAt)}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Total {formatAdminCurrency(selectedBooking.totalAmount)}
                </p>
              </div>
            </form>
          </DrawerPanel>
        )}
      </div>
    </div>
  )
}

export default BookingManagementPage
