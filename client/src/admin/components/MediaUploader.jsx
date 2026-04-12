import AdminIcon from './AdminIcon.jsx'

function MediaUploader({
  title = 'Upload Assets',
  description = 'Drop files here or browse your media library.',
}) {
  return (
    <div className="rounded-[28px] border border-dashed border-slate-300 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(241,245,249,0.7))] p-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white">
        <AdminIcon name="upload" className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button type="button" className="admin-button">
          Browse Files
        </button>
        <button type="button" className="admin-button-secondary">
          Open Library
        </button>
      </div>
    </div>
  )
}

export default MediaUploader
