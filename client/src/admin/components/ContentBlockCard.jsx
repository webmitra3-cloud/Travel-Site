import AdminIcon from './AdminIcon.jsx'
import StatusBadge from './StatusBadge.jsx'

function ContentBlockCard({ title, description, preview, enabled, icon, onEditLabel = 'Edit' }) {
  return (
    <article className="admin-block-card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="admin-icon-shell mt-1">
            <AdminIcon name={icon} className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge tone={enabled ? 'success' : 'warning'}>
                {enabled ? 'Enabled' : 'Disabled'}
              </StatusBadge>
              <span className="text-xs uppercase tracking-[0.22em] text-slate-400">{preview}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="admin-icon-button" aria-label="Reorder">
            <AdminIcon name="drag" className="h-4 w-4" />
          </button>
          <button type="button" className="admin-button-secondary">
            {onEditLabel}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ContentBlockCard
