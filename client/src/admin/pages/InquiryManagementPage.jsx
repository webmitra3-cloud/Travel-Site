import { useMemo, useState } from 'react'
import { useGetAdminInquiriesQuery } from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import DrawerPanel from '../components/DrawerPanel.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { formatAdminDate, formatAdminDateTime } from '../utils/adminFormatters.js'

const modeMeta = {
  preferred: {
    title: 'Preferred date inquiries',
    description: 'Trip request records submitted through the public inquiry flow.',
    path: 'Preferred Dates',
    requestType: 'TRIP_REQUEST',
    emptyTitle: 'No trip requests yet',
    emptyDescription: 'Preferred-date requests will appear here after travelers use the trip request form.',
  },
  messages: {
    title: 'Contact messages',
    description: 'General contact and support messages received from the public site.',
    path: 'Contact Messages',
    requestType: 'GENERAL',
    emptyTitle: 'No messages yet',
    emptyDescription: 'General contact messages will appear here after visitors submit the contact form.',
  },
}

function InquiryManagementPage({ mode = 'preferred' }) {
  const meta = modeMeta[mode] || modeMeta.preferred
  const { data, isLoading, error, refetch } = useGetAdminInquiriesQuery({ limit: 100 })
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  const inquiryItems = data?.items
  const filteredRows = useMemo(() => {
    const normalizedQuery = search.trim().toLowerCase()
    const inquiries = Array.isArray(inquiryItems) ? inquiryItems : []
    return inquiries
      .filter((item) => item.requestType === meta.requestType)
      .filter((item) => {
        if (!normalizedQuery) return true
        return [
          item.name,
          item.email,
          item.destination,
          item.subject,
          item.message,
          item.status,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(normalizedQuery))
      })
  }, [inquiryItems, meta.requestType, search])

  const selected = filteredRows.find((item) => item._id === selectedId) || filteredRows[0] || null

  if (isLoading) return <Loader label="Loading inquiries..." />

  if (error) {
    return (
      <EmptyState
        title="Inquiry inbox unavailable"
        description="Inquiry records could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bookings & Inquiries"
        title={meta.title}
        description={meta.description}
        breadcrumbs={['Admin', 'Operations', meta.path]}
      />

      <SectionCard title="Inquiry inbox" subtitle="Only saved inquiry records are rendered here.">
        {filteredRows.length === 0 ? (
          <EmptyState
            title={meta.emptyTitle}
            description={meta.emptyDescription}
            actionLabel={search ? 'Clear Search' : 'Refresh'}
            onAction={() => {
              if (search) setSearch('')
              else refetch()
            }}
          />
        ) : (
          <div className="grid gap-6 2xl:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-3">
              <div className="admin-search">
                <input
                  placeholder="Search by traveler, destination, or subject"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              {filteredRows.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setSelectedId(item._id)}
                  className={`w-full rounded-[28px] border px-5 py-5 text-left transition ${
                    selected?._id === item._id
                      ? 'border-sky-300 bg-sky-50/70'
                      : 'border-slate-200 bg-white hover:border-sky-200 hover:bg-sky-50/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                        {formatAdminDate(item.createdAt)}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-slate-950">
                        {item.name || item.email || 'Traveler'}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        {item.subject}
                        {item.destination ? ` / ${item.destination}` : ''}
                      </p>
                    </div>
                    <StatusBadge tone="info">{item.status || 'NEW'}</StatusBadge>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.message}</p>
                </button>
              ))}
            </div>

            {selected && (
              <DrawerPanel
                title={selected.name || selected.email || 'Inquiry'}
                subtitle={selected.subject}
              >
                <div className="space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Email</p>
                      <p className="mt-2 text-sm font-semibold text-slate-950">
                        {selected.email || 'Not provided'}
                      </p>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Phone</p>
                      <p className="mt-2 text-sm font-semibold text-slate-950">
                        {selected.phone || 'Not provided'}
                      </p>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Destination</p>
                      <p className="mt-2 text-sm font-semibold text-slate-950">
                        {selected.destination || 'Not provided'}
                      </p>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Travel date</p>
                      <p className="mt-2 text-sm font-semibold text-slate-950">
                        {selected.travelDate ? formatAdminDate(selected.travelDate) : 'Not provided'}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Message</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{selected.message}</p>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Submitted</p>
                    <p className="mt-2 text-sm font-semibold text-slate-950">
                      {formatAdminDateTime(selected.createdAt)}
                    </p>
                  </div>
                </div>
              </DrawerPanel>
            )}
          </div>
        )}
      </SectionCard>
    </div>
  )
}

export default InquiryManagementPage
