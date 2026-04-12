import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/AdminSidebar.jsx'
import AdminTopbar from '../components/AdminTopbar.jsx'
import { adminNavigation } from '../adminConfig.js'

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="admin-shell-premium">
      <AdminSidebar
        navigation={adminNavigation}
        collapsed={collapsed}
        onToggle={() => setCollapsed((current) => !current)}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <div className={`admin-content-shell ${collapsed ? 'lg:pl-[98px]' : 'lg:pl-[312px]'}`}>
        <AdminTopbar onOpenSidebar={() => setMobileOpen(true)} />
        <main className="admin-content-area">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
