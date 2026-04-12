import AdminIcon from './AdminIcon.jsx'
import StatusBadge from './StatusBadge.jsx'

function toneFromStatus(status = '') {
  const normalized = status.toLowerCase()
  if (normalized.includes('confirm') || normalized.includes('paid') || normalized.includes('live')) {
    return 'success'
  }
  if (normalized.includes('pending') || normalized.includes('draft') || normalized.includes('new')) {
    return 'warning'
  }
  if (
    normalized.includes('cancel') ||
    normalized.includes('unread') ||
    normalized.includes('inactive')
  ) {
    return 'danger'
  }
  return 'info'
}

function DataTable({
  columns,
  rows,
  title,
  subtitle,
  searchPlaceholder = 'Search records',
  actions,
  searchValue = '',
  onSearchChange,
  rowActions,
}) {
  const showSearch = typeof onSearchChange === 'function'
  const showActionsColumn = typeof rowActions === 'function'

  return (
    <div className="admin-surface overflow-hidden">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            {title && <h3 className="font-display text-2xl text-slate-950">{title}</h3>}
            {subtitle && <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {showSearch && (
              <div className="admin-search">
                <AdminIcon name="search" className="h-4 w-4" />
                <input
                  placeholder={searchPlaceholder}
                  value={searchValue}
                  onChange={(event) => onSearchChange(event.target.value)}
                />
              </div>
            )}
            {actions}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto px-4 pb-4 pt-2">
        <table className="admin-table-premium">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
              {showActionsColumn && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id || row._id || index}>
                {columns.map((column) => {
                  const value = row[column.key]
                  if (column.type === 'status') {
                    return (
                      <td key={column.key}>
                        <StatusBadge tone={toneFromStatus(value)}>{value}</StatusBadge>
                      </td>
                    )
                  }
                  if (column.render) {
                    return <td key={column.key}>{column.render(value, row)}</td>
                  }
                  return <td key={column.key}>{value}</td>
                })}
                {showActionsColumn && <td>{rowActions(row)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
