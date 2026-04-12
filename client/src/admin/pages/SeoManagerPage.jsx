import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'

function SeoManagerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Marketing & SEO"
        title="SEO meta manager"
        description="No database-backed SEO collection exists yet, so this page does not invent page metadata or placeholder SEO records."
        breadcrumbs={['Admin', 'Marketing', 'SEO']}
      />

      <EmptyState
        title="No SEO records yet"
        description="Add a real SEO persistence layer before exposing editable page metadata here."
        actionLabel="Refresh"
      />
    </div>
  )
}

export default SeoManagerPage
