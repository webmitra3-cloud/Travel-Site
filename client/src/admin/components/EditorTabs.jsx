function EditorTabs({ active = 'Content' }) {
  const tabs = ['Content', 'Media', 'SEO', 'Settings', 'Preview']

  return (
    <div className="flex flex-wrap gap-2 rounded-[26px] border border-slate-200 bg-white/90 p-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
            tab === active
              ? 'bg-slate-950 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

export default EditorTabs
