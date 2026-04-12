function SectionCard({ title, subtitle, actions, children, className = '' }) {
  return (
    <section className={`admin-surface p-6 ${className}`}>
      {(title || subtitle || actions) && (
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            {title && <h2 className="font-display text-2xl text-slate-950">{title}</h2>}
            {subtitle && <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

export default SectionCard
