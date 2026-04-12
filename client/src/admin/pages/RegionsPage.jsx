import { useMemo, useState } from 'react'
import {
  useCreateAdminRegionMutation,
  useDeleteAdminRegionMutation,
  useGetAdminRegionsQuery,
  useGetAdminTreksQuery,
  useUpdateAdminRegionMutation,
} from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PreviewCard from '../components/PreviewCard.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { resolveAdminAsset } from '../utils/adminFormatters.js'

const initialForm = { name: '', description: '', image: '' }
const NEW_REGION_ID = '__new__'
const buildRegionForm = (region) => ({
  name: region.name || '',
  description: region.description || '',
  image: region.image || '',
})

function RegionsPage() {
  const { data, isLoading, error, refetch } = useGetAdminRegionsQuery({ limit: 100 })
  const { data: trekData } = useGetAdminTreksQuery({ limit: 200 })
  const [createRegion, { isLoading: isCreating }] = useCreateAdminRegionMutation()
  const [updateRegion, { isLoading: isUpdating }] = useUpdateAdminRegionMutation()
  const [deleteRegion, { isLoading: isDeleting }] = useDeleteAdminRegionMutation()
  const [selectedId, setSelectedId] = useState(null)
  const [selectedSnapshot, setSelectedSnapshot] = useState(null)

  const regionItems = data?.items
  const trekItems = trekData?.items
  const regions = useMemo(() => (Array.isArray(regionItems) ? regionItems : []), [regionItems])
  const treks = useMemo(() => (Array.isArray(trekItems) ? trekItems : []), [trekItems])
  const isCreatingNew = selectedId === NEW_REGION_ID
  const selectedRegion = regions.find((item) => item._id === selectedId) || null
  const activeRegion =
    isCreatingNew ? null : selectedRegion || selectedSnapshot || regions[0] || null
  const formValues = activeRegion ? buildRegionForm(activeRegion) : initialForm
  const activeRegionId = activeRegion?._id || null
  const isSaving = isCreating || isUpdating

  const trekCountByRegion = useMemo(
    () =>
      treks.reduce((counts, trek) => {
        const regionId = trek.region?._id || trek.region
        if (!regionId) return counts
        counts[regionId] = (counts[regionId] || 0) + 1
        return counts
      }, {}),
    [treks],
  )

  const handleCreateNew = () => {
    setSelectedId(NEW_REGION_ID)
    setSelectedSnapshot(null)
  }

  const handleSelectRegion = (region) => {
    setSelectedId(region._id)
    setSelectedSnapshot(region)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      name: String(formData.get('name') || ''),
      description: String(formData.get('description') || ''),
      image: String(formData.get('image') || ''),
    }

    if (activeRegionId) {
      const updated = await updateRegion({ id: activeRegionId, ...payload }).unwrap()
      setSelectedId(updated._id)
      setSelectedSnapshot(updated)
      return
    }
    const created = await createRegion(payload).unwrap()
    setSelectedId(created._id)
    setSelectedSnapshot(created)
  }

  const handleDelete = async () => {
    if (!activeRegionId) return
    const nextRegion = regions.find((item) => item._id !== activeRegionId) || null
    await deleteRegion(activeRegionId).unwrap()
    setSelectedId(nextRegion?._id || NEW_REGION_ID)
    setSelectedSnapshot(nextRegion)
  }

  if (isLoading) return <Loader label="Loading regions..." />

  if (error) {
    return (
      <EmptyState
        title="Regions unavailable"
        description="The region collection could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Regions and destination manager"
        description="Manage saved destination records only. Trek counts are derived from live trek documents linked to each region."
        breadcrumbs={['Admin', 'Content', 'Regions']}
        actions={
          <button type="button" className="admin-button" onClick={handleCreateNew}>
            Add Region
          </button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SectionCard title="Destination collection" subtitle="Saved regions and linked trek counts.">
          {regions.length === 0 ? (
            <EmptyState
              title="No regions yet"
              description="Create the first region so treks can be organized by destination."
              actionLabel="Add Region"
              onAction={handleCreateNew}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {regions.map((region) => (
                <button
                  key={region._id}
                  type="button"
                  onClick={() => handleSelectRegion(region)}
                  className="text-left"
                >
                  <PreviewCard
                    title={region.name}
                    description={`${trekCountByRegion[region._id] || 0} trek records linked.`}
                    status={activeRegionId === region._id ? 'Published' : undefined}
                    image={resolveAdminAsset(region.image)}
                  />
                </button>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard
          title={activeRegion ? 'Edit region' : 'Create region'}
          subtitle="Changes here are written to the real region collection."
        >
          <form
            key={activeRegionId || NEW_REGION_ID}
            className="grid gap-4"
            onSubmit={handleSubmit}
          >
            <label className="admin-field">
              <span>Region title</span>
              <input
                name="name"
                defaultValue={formValues.name}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Description</span>
              <textarea
                rows="5"
                name="description"
                defaultValue={formValues.description}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Image URL or upload path</span>
              <input
                name="image"
                defaultValue={formValues.image}
                className="admin-input"
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="admin-button" disabled={isSaving}>
                {isSaving ? 'Saving...' : activeRegion ? 'Update Region' : 'Create Region'}
              </button>
              {activeRegionId && (
                <button
                  type="button"
                  className="admin-button-secondary"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete Region'}
                </button>
              )}
            </div>
          </form>
        </SectionCard>
      </div>
    </div>
  )
}

export default RegionsPage
