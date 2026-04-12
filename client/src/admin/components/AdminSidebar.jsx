import { NavLink } from 'react-router-dom'
import AdminIcon from './AdminIcon.jsx'

function SidebarItem({ item, collapsed }) {
  return (
    <NavLink
      to={item.path}
      end={item.path === '/admin'}
      className={({ isActive }) =>
        `admin-sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`
      }
      title={collapsed ? item.label : undefined}
    >
      <div className="flex items-center gap-3">
        <AdminIcon name={item.icon} className="h-[18px] w-[18px]" />
        {!collapsed && <span>{item.label}</span>}
      </div>
      {!collapsed && item.badge && <span className="admin-sidebar-badge">{item.badge}</span>}
    </NavLink>
  )
}

function AdminSidebar({ navigation, collapsed, onToggle, open, onClose }) {
  return (
    <>
      <div
        className={`admin-sidebar-overlay ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`admin-sidebar-shell ${collapsed ? 'lg:w-[98px]' : 'lg:w-[312px]'} ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-6">
          {!collapsed && (
            <div>
              <p className="text-xs uppercase tracking-[0.34em] text-sky-300">Everest Encounter</p>
              <h2 className="mt-2 font-display text-2xl text-white">Admin CMS</h2>
            </div>
          )}
          <button type="button" className="admin-sidebar-toggle" onClick={onToggle}>
            <AdminIcon name={collapsed ? 'chevronRight' : 'chevronLeft'} className="h-4 w-4" />
          </button>
        </div>

        <div className="admin-sidebar-scroll">
          {navigation.map((section) => (
            <div key={section.group} className="mb-7">
              {!collapsed && (
                <p className="mb-3 px-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                  {section.group}
                </p>
              )}
              <div className="space-y-2">
                {section.items.map((item) => (
                  <SidebarItem key={item.path} item={item} collapsed={collapsed} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {!collapsed && (
          <div className="border-t border-white/10 px-6 py-5">
            <div className="rounded-[28px] bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Workspace</p>
              <h3 className="mt-3 text-lg font-semibold text-white">
                Seasonal campaign publishing window is open
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Push updated hero slides, CTA blocks, and Meta campaign assets from one control
                center.
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}

export default AdminSidebar
