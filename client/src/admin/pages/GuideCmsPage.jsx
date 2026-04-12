import PageHeader from '../components/PageHeader.jsx'
import EmptyState from '../components/EmptyState.jsx'

function GuideCmsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Guide and preparation editor"
        description="No database-backed guide CMS collection exists yet, so this page does not invent guide blocks or placeholder sections."
        breadcrumbs={['Admin', 'Content', 'Guide']}
      />

      <EmptyState
        title="No guide CMS data model yet"
        description="Create a real guide content collection before adding editable preparation blocks here."
        actionLabel="Refresh"
      />
    </div>
  )
}

export default GuideCmsPage
