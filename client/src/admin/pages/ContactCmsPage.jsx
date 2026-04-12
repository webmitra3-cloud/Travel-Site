import PageHeader from '../components/PageHeader.jsx'
import EmptyState from '../components/EmptyState.jsx'

function ContactCmsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Contact and footer settings"
        description="No database-backed contact/footer CMS document exists yet, so this page stays empty instead of inventing company details or footer links."
        breadcrumbs={['Admin', 'Content', 'Contact']}
      />

      <EmptyState
        title="No contact CMS data model yet"
        description="Add a real contact settings collection before exposing editable company details or footer blocks here."
        actionLabel="Refresh"
      />
    </div>
  )
}

export default ContactCmsPage
