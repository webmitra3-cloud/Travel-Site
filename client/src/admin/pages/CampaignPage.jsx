import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'

const modeMap = {
  landing: {
    title: 'Campaign landing sections',
    description: 'No database-backed landing page collection exists yet.',
    breadcrumb: 'Landing Sections',
  },
  newsletter: {
    title: 'Newsletter and CTA blocks',
    description: 'No database-backed newsletter or CTA block collection exists yet.',
    breadcrumb: 'Newsletter',
  },
}

function CampaignPage({ mode = 'landing' }) {
  const config = modeMap[mode] || modeMap.landing

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Marketing & SEO"
        title={config.title}
        description={config.description}
        breadcrumbs={['Admin', 'Marketing', config.breadcrumb]}
      />

      <EmptyState
        title="No campaign records yet"
        description="Add a real campaign content model before exposing editable landing or newsletter blocks here."
        actionLabel="Refresh"
      />
    </div>
  )
}

export default CampaignPage
