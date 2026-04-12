import StatusBadge from './StatusBadge.jsx'

const toneFromStatus = (status = '') => {
  const normalized = status.toLowerCase()
  if (normalized.includes('publish') || normalized.includes('active') || normalized.includes('feature')) {
    return 'success'
  }
  if (normalized.includes('draft') || normalized.includes('inactive')) {
    return 'warning'
  }
  return 'info'
}

function PreviewCard({ title, description, status, image }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">
      {image && <img src={image} alt={title} className="h-40 w-full object-cover" />}
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
          {status && (
            <StatusBadge tone={toneFromStatus(status)}>
              {status}
            </StatusBadge>
          )}
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      </div>
    </article>
  )
}

export default PreviewCard
