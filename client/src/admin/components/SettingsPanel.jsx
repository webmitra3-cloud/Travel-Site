function SettingsPanel({ title, description, children }) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      {description && <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  )
}

export default SettingsPanel
