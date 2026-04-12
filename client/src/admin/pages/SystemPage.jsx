import { useMemo, useState } from 'react'
import { useGetAdminUsersQuery } from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import DataTable from '../components/DataTable.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { formatAdminDate } from '../utils/adminFormatters.js'

const modeMap = {
  users: {
    title: 'Users and admins',
    description: 'This table renders actual saved user records only.',
    breadcrumb: 'Users / Admins',
  },
  settings: {
    title: 'System settings',
    description: 'No database-backed system settings document exists yet.',
    breadcrumb: 'Settings',
  },
  languages: {
    title: 'Language settings',
    description: 'No database-backed language settings collection exists yet.',
    breadcrumb: 'Language Settings',
  },
  currency: {
    title: 'Currency settings',
    description: 'No database-backed currency settings collection exists yet.',
    breadcrumb: 'Currency Settings',
  },
}

function SystemPage({ mode = 'settings' }) {
  const config = modeMap[mode] || modeMap.settings
  const { data, isLoading, error, refetch } = useGetAdminUsersQuery({ limit: 200 }, { skip: mode !== 'users' })
  const [search, setSearch] = useState('')

  const userItems = data?.items
  const users = useMemo(() => (Array.isArray(userItems) ? userItems : []), [userItems])
  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return users
      .filter((item) => {
        if (!query) return true
        return [item.name, item.email, item.role, item.country]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query))
      })
      .map((item) => ({
        _id: item._id,
        name: item.name,
        role: item.role,
        email: item.email,
        country: item.country || 'Not set',
        joined: formatAdminDate(item.createdAt),
        status: item.isActive === false ? 'Inactive' : 'Active',
      }))
  }, [search, users])

  if (mode !== 'users') {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="System"
          title={config.title}
          description={config.description}
          breadcrumbs={['Admin', 'System', config.breadcrumb]}
        />
        <EmptyState
          title="No saved settings yet"
          description="This page will stay empty until a real persistence model exists for these settings."
          actionLabel="Refresh"
        />
      </div>
    )
  }

  if (isLoading) return <Loader label="Loading users..." />

  if (error) {
    return (
      <EmptyState
        title="Users unavailable"
        description="User records could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="System"
        title={config.title}
        description={config.description}
        breadcrumbs={['Admin', 'System', config.breadcrumb]}
      />

      {users.length === 0 ? (
        <EmptyState
          title="No users yet"
          description="User accounts will appear here after real registrations are saved."
          actionLabel="Refresh"
          onAction={refetch}
        />
      ) : (
        <DataTable
          title="User roster"
          subtitle="All saved user records, including admins."
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'role', label: 'Role' },
            { key: 'email', label: 'Email' },
            { key: 'country', label: 'Country' },
            { key: 'joined', label: 'Joined' },
            { key: 'status', label: 'Status', type: 'status' },
          ]}
          rows={rows}
          searchPlaceholder="Search users"
          searchValue={search}
          onSearchChange={setSearch}
        />
      )}
    </div>
  )
}

export default SystemPage
