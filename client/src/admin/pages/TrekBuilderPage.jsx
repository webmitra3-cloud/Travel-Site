import { useMemo, useState } from 'react'
import {
  useGetAdminReviewsQuery,
  useGetAdminTreksQuery,
} from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ReorderList from '../components/ReorderList.jsx'
import SectionCard from '../components/SectionCard.jsx'

const buildSections = (trek, reviewCount) => [
  {
    id: 'overview',
    title: 'Overview block',
    description: trek.overview || trek.description || 'No overview saved',
    enabled: Boolean(trek.overview || trek.description),
  },
  {
    id: 'itinerary',
    title: 'Itinerary timeline',
    description: `${trek.itinerary?.length || 0} itinerary days saved`,
    enabled: (trek.itinerary?.length || 0) > 0,
  },
  {
    id: 'included',
    title: 'Included services',
    description: `${trek.included?.length || 0} saved items`,
    enabled: (trek.included?.length || 0) > 0,
  },
  {
    id: 'excluded',
    title: 'Excluded services',
    description: `${trek.excluded?.length || 0} saved items`,
    enabled: (trek.excluded?.length || 0) > 0,
  },
  {
    id: 'equipment',
    title: 'Equipment guide',
    description: `${trek.equipment?.length || 0} saved items`,
    enabled: (trek.equipment?.length || 0) > 0,
  },
  {
    id: 'faq',
    title: 'FAQ stack',
    description: `${trek.faqs?.length || 0} saved questions`,
    enabled: (trek.faqs?.length || 0) > 0,
  },
  {
    id: 'route-map',
    title: 'Route map module',
    description: trek.mapImage ? 'Map image saved' : 'No map image saved',
    enabled: Boolean(trek.mapImage),
  },
  {
    id: 'elevation',
    title: 'Elevation graph',
    description: trek.elevationChart ? 'Elevation chart saved' : 'No elevation chart saved',
    enabled: Boolean(trek.elevationChart),
  },
  {
    id: 'reviews',
    title: 'Reviews block',
    description: `${reviewCount} traveler reviews linked`,
    enabled: reviewCount > 0,
  },
]

function TrekBuilderPage() {
  const { data: trekData, isLoading, error, refetch } = useGetAdminTreksQuery({ limit: 200 })
  const { data: reviewData } = useGetAdminReviewsQuery({ limit: 200 })
  const [selectedId, setSelectedId] = useState(null)

  const treks = trekData?.items || []
  const reviews = reviewData?.items || []
  const selectedTrek = treks.find((item) => item._id === selectedId) || treks[0] || null
  const reviewCount = reviews.filter((item) => item.trek?._id === selectedTrek?._id).length
  const sections = useMemo(
    () => (selectedTrek ? buildSections(selectedTrek, reviewCount) : []),
    [reviewCount, selectedTrek],
  )

  if (isLoading) return <Loader label="Loading trek builder data..." />

  if (error) {
    return (
      <EmptyState
        title="Trek builder unavailable"
        description="Trek records could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  if (!selectedTrek) {
    return (
      <EmptyState
        title="No trek records yet"
        description="Create a trek first to inspect which detail-page sections are backed by real content."
        actionLabel="Refresh"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Trek detail builder"
        description="This builder no longer shows placeholder modules. It reflects which sections of the selected trek are actually backed by saved content."
        breadcrumbs={['Admin', 'Content', 'Trek Detail Builder']}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <SectionCard title="Available detail sections" subtitle="Sections enabled by the selected trek document.">
          <div className="mb-5 flex flex-wrap gap-3">
            {treks.map((trek) => (
              <button
                key={trek._id}
                type="button"
                onClick={() => setSelectedId(trek._id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                  selectedTrek._id === trek._id
                    ? 'border-sky-300 bg-sky-50 text-sky-700'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {trek.name}
              </button>
            ))}
          </div>
          <ReorderList items={sections} />
        </SectionCard>

        <SectionCard title="Selected trek summary" subtitle="Real content coverage for the current detail page.">
          <div className="grid gap-4">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Trek</p>
              <p className="mt-2 text-lg font-semibold text-slate-950">{selectedTrek.name}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Region</p>
              <p className="mt-2 text-sm text-slate-700">
                {selectedTrek.region?.name || 'No region saved'}
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Content blocks enabled</p>
              <p className="mt-2 text-sm text-slate-700">
                {sections.filter((item) => item.enabled).length} of {sections.length}
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Reviews linked</p>
              <p className="mt-2 text-sm text-slate-700">{reviewCount}</p>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}

export default TrekBuilderPage
