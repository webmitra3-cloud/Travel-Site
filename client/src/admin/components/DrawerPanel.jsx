function DrawerPanel({ title, subtitle, children, footer }) {
  return (
    <aside className="admin-drawer">
      <div className="border-b border-slate-200 px-6 py-5">
        <h3 className="font-display text-2xl text-slate-950">{title}</h3>
        {subtitle && <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>}
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      {footer && <div className="border-t border-slate-200 px-6 py-5">{footer}</div>}
    </aside>
  )
}

export default DrawerPanel
