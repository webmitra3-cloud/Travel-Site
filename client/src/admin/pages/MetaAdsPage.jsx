import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'

function MetaAdsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Marketing & SEO"
        title="Meta Ads and tracking"
        description="No database-backed ads or tracking collection exists yet, so this page stays empty instead of showing placeholder campaign settings."
        breadcrumbs={['Admin', 'Marketing', 'Meta Ads']}
      />

      <EmptyState
        title="No tracking records yet"
        description="Create a real ads/tracking model before adding editable configuration here."
        actionLabel="Refresh"
      />
    </div>
  )
}

export default MetaAdsPage
