import { useMemo, useState } from 'react'
import { useGetAdminBookingsQuery } from '../../api/bookingApi.js'
import Loader from '../../components/Loader.jsx'
import DataTable from '../components/DataTable.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { formatAdminCurrency, formatAdminDate } from '../utils/adminFormatters.js'

function InvoiceRecordsPage() {
  const { data, isLoading, error, refetch } = useGetAdminBookingsQuery({ limit: 100 })
  const [search, setSearch] = useState('')
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const bookingItems = data?.items
  const bookings = useMemo(() => (Array.isArray(bookingItems) ? bookingItems : []), [bookingItems])
  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return bookings
      .filter((item) => {
        if (!query) return true
        return [
          item.requestCode,
          item.user?.name,
          item.user?.email,
          item.trek?.name,
          item.trekNameSnapshot,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query))
      })
      .map((item) => ({
        _id: item._id,
        id: item.requestCode || item._id,
        traveler: item.user?.name || item.contactName || 'Traveler',
        trip: item.trek?.name || item.trekNameSnapshot || 'Custom trip',
        amount: formatAdminCurrency(item.totalAmount),
        issued: formatAdminDate(item.paidAt || item.updatedAt || item.createdAt),
        status: item.paymentStatus,
      }))
  }, [bookings, search])

  if (isLoading) return <Loader label="Loading invoice records..." />

  if (error) {
    return (
      <EmptyState
        title="Invoice records unavailable"
        description="Payment-backed booking records could not be loaded."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  if (!bookings.length) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Bookings & Inquiries"
          title="Invoice and receipt records"
          description="Receipts are generated from live booking records only."
          breadcrumbs={['Admin', 'Operations', 'Invoices']}
        />
        <EmptyState
          title="No invoice records yet"
          description="Invoice and receipt rows will appear once booking records exist."
          actionLabel="Refresh"
          onAction={refetch}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bookings & Inquiries"
        title="Invoice and receipt records"
        description="These rows are derived from actual booking records and payment statuses. No invoice placeholders are shown."
        breadcrumbs={['Admin', 'Operations', 'Invoices']}
      />

      <DataTable
        title="Financial records"
        subtitle="Receipts generated from live booking and payment data."
        columns={[
          { key: 'id', label: 'Record ID' },
          { key: 'traveler', label: 'Traveler' },
          { key: 'trip', label: 'Trip' },
          { key: 'amount', label: 'Amount' },
          { key: 'issued', label: 'Issued' },
          { key: 'status', label: 'Status', type: 'status' },
        ]}
        rows={rows}
        searchPlaceholder="Search invoice records"
        searchValue={search}
        onSearchChange={setSearch}
        rowActions={(row) => (
          <a
            href={`${apiBase}/bookings/${row._id}/invoice`}
            className="admin-button-secondary"
            target="_blank"
            rel="noreferrer"
          >
            Receipt
          </a>
        )}
      />
    </div>
  )
}

export default InvoiceRecordsPage
