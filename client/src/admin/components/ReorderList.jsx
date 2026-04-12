import AdminIcon from './AdminIcon.jsx'
import StatusBadge from './StatusBadge.jsx'

function ReorderList({ items, metaKey = 'enabled' }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={item.id || item.title}
          className="flex items-center justify-between gap-4 rounded-[26px] border border-slate-200 bg-white px-4 py-4"
        >
          <div className="flex items-center gap-4">
            <button type="button" className="admin-icon-button" aria-label="Reorder">
              <AdminIcon name="drag" className="h-4 w-4" />
            </button>
            <div>
              <p className="font-semibold text-slate-950">
                {index + 1}. {item.title}
              </p>
              {item.description && (
                <p className="mt-1 text-sm text-slate-500">{item.description}</p>
              )}
            </div>
          </div>
          <StatusBadge tone={item[metaKey] ? 'success' : 'warning'}>
            {item[metaKey] ? 'Active' : 'Off'}
          </StatusBadge>
        </div>
      ))}
    </div>
  )
}

export default ReorderList
