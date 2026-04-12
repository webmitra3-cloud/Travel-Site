import AdminIcon from './AdminIcon.jsx'

function ConfirmModal({
  title = 'Delete Section',
  description = 'This action affects published content and should be confirmed before continuing.',
}) {
  return (
    <div className="rounded-[28px] border border-rose-200 bg-rose-50/90 p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-600 text-white">
          <AdminIcon name="close" className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-rose-900">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-rose-800">{description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" className="rounded-2xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white">
              Confirm Delete
            </button>
            <button type="button" className="admin-button-secondary">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
