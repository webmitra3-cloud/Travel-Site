import AdminIcon from './AdminIcon.jsx'

function StatCard({ title, value, delta, icon, accent = 'from-slate-500/15 to-transparent' }) {
  return (
    <article className="admin-surface relative overflow-hidden p-5">
      <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{title}</p>
          <p className="mt-3 text-4xl font-semibold text-slate-950">{value}</p>
          <p className="mt-2 text-sm text-slate-600">{delta}</p>
        </div>
        <div className="admin-icon-shell">
          <AdminIcon name={icon} className="h-5 w-5" />
        </div>
      </div>
    </article>
  )
}

export default StatCard
