import AdminIcon from './AdminIcon.jsx'

function EmptyState({ title, description, actionLabel = 'Create New', onAction, actions }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[32px] border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center">
      <div className="admin-icon-shell">
        <AdminIcon name="sparkles" className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">{description}</p>
      {actions || (
        <button type="button" className="admin-button mt-6" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState
