import { useMemo, useState } from 'react'
import { useGetAdminReviewsQuery } from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { formatAdminDate } from '../utils/adminFormatters.js'

function ReviewsCmsPage() {
  const { data, isLoading, error, refetch } = useGetAdminReviewsQuery({ limit: 100 })
  const [search, setSearch] = useState('')

  const reviewItems = data?.items
  const reviews = useMemo(() => (Array.isArray(reviewItems) ? reviewItems : []), [reviewItems])
  const filteredReviews = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return reviews
    return reviews.filter((item) =>
      [item.user?.name, item.user?.email, item.trek?.name, item.comment]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    )
  }, [reviews, search])

  if (isLoading) return <Loader label="Loading reviews..." />

  if (error) {
    return (
      <EmptyState
        title="Reviews unavailable"
        description="Review records could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Reviews and testimonials"
        description="Only actual traveler reviews are shown here. Moderation flags are not faked when the backend does not store them."
        breadcrumbs={['Admin', 'Content', 'Reviews']}
      />

      <SectionCard title="Traveler reviews" subtitle="Saved review records linked to completed bookings.">
        {reviews.length === 0 ? (
          <EmptyState
            title="No reviews yet"
            description="Reviews will appear after travelers with completed bookings submit them."
            actionLabel="Refresh"
            onAction={refetch}
          />
        ) : (
          <>
            <div className="admin-search mb-5 max-w-md">
              <input
                placeholder="Search traveler, trek, or review text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            {filteredReviews.length === 0 ? (
              <EmptyState
                title="No matching reviews"
                description="Try a different traveler name, trek title, or keyword."
                actionLabel="Clear Search"
                onAction={() => setSearch('')}
              />
            ) : (
              <div className="grid gap-4 xl:grid-cols-3">
                {filteredReviews.map((item) => (
                  <article
                    key={item._id}
                    className="rounded-[30px] border border-slate-200 bg-white px-5 py-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold text-slate-950">
                          {item.user?.name || 'Traveler'}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.trek?.name || 'Unknown trek'}
                        </p>
                      </div>
                      <StatusBadge tone="info">{Number(item.rating || 0).toFixed(1)} / 5</StatusBadge>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.comment || 'No written review provided.'}
                    </p>
                    <p className="mt-5 text-xs uppercase tracking-[0.22em] text-slate-400">
                      Submitted {formatAdminDate(item.createdAt)}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </SectionCard>
    </div>
  )
}

export default ReviewsCmsPage
