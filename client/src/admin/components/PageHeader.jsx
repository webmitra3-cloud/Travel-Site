function PageHeader({ eyebrow, title, description, breadcrumbs = [], actions }) {
  return (
    <div className="admin-page-header">
      <div>
        {breadcrumbs.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-400">
            {breadcrumbs.map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-2">
                {index > 0 && <span className="text-slate-300">/</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}
        {eyebrow && (
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.34em] text-sky-700">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-display text-4xl text-slate-950 md:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  )
}

export default PageHeader
