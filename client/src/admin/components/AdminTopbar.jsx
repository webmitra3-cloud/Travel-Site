import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import AdminIcon from './AdminIcon.jsx'
import { breadcrumbLabelMap } from '../adminConfig.js'

const routeToBreadcrumbs = (pathname) => {
  const exact = breadcrumbLabelMap[pathname]
  if (exact) {
    const parts = pathname.split('/').filter(Boolean)
    if (parts.length <= 1) return ['Admin', exact]
  }

  const segments = pathname.split('/').filter(Boolean)
  return ['Admin', ...segments.slice(1).map((segment) => segment.replaceAll('-', ' '))]
}

function AdminTopbar({ onOpenSidebar }) {
  const location = useLocation()
  const user = useSelector((state) => state.auth.user)
  const breadcrumbs = routeToBreadcrumbs(location.pathname)

  return (
    <header className="admin-topbar-shell">
      <div className="flex items-center gap-3">
        <button type="button" className="admin-icon-button lg:hidden" onClick={onOpenSidebar}>
          <AdminIcon name="menu" className="h-4 w-4" />
        </button>
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-slate-400">
            {breadcrumbs.join(' / ')}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Manage premium travel content, operations, and campaign assets from one workspace.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="admin-search hidden md:flex">
          <AdminIcon name="search" className="h-4 w-4" />
          <input placeholder="Search admin records" readOnly />
        </div>
        <button type="button" className="admin-icon-button relative">
          <AdminIcon name="bell" className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
        </button>
        <div className="admin-profile-chip">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
            {(user?.name || 'A').slice(0, 1).toUpperCase()}
          </div>
          <div className="hidden text-left md:block">
            <p className="text-sm font-semibold text-slate-950">{user?.name || 'Admin'}</p>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">CMS Operator</p>
          </div>
          <AdminIcon name="chevronRight" className="hidden h-4 w-4 rotate-90 text-slate-400 md:block" />
        </div>
      </div>
    </header>
  )
}

export default AdminTopbar
