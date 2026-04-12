import { useMemo, useState } from 'react'
import {
  useCreateAdminTrekMutation,
  useDeleteAdminTrekMutation,
  useGetAdminRegionsQuery,
  useGetAdminTreksQuery,
  useUpdateAdminTrekMutation,
} from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { formatAdminCurrency, resolveAdminAsset } from '../utils/adminFormatters.js'

const difficultyOptions = ['Easy', 'Moderate', 'Challenging', 'Extreme']

const initialForm = {
  name: '',
  region: '',
  location: '',
  description: '',
  overview: '',
  image: '',
  days: 0,
  difficulty: 'Moderate',
  bestSeason: '',
  altitude: 0,
  price: 0,
  maxGroupSize: 12,
  accommodation: '',
  highlights: '',
  included: '',
  excluded: '',
  equipment: '',
  isActive: true,
}

const joinList = (items) => (Array.isArray(items) ? items.join(', ') : '')
const NEW_TREK_ID = '__new__'
const createInitialForm = (regionId = '') => ({
  ...initialForm,
  region: regionId,
})
const buildTrekForm = (trek) => ({
  name: trek.name || '',
  region: trek.region?._id || trek.region || '',
  location: trek.location || '',
  description: trek.description || '',
  overview: trek.overview || '',
  image: trek.image || '',
  days: trek.days || 0,
  difficulty: trek.difficulty || 'Moderate',
  bestSeason: trek.bestSeason || '',
  altitude: trek.altitude || 0,
  price: trek.price || 0,
  maxGroupSize: trek.maxGroupSize || 12,
  accommodation: trek.accommodation || '',
  highlights: joinList(trek.highlights),
  included: joinList(trek.included),
  excluded: joinList(trek.excluded),
  equipment: joinList(trek.equipment),
  isActive: trek.isActive !== false,
})
const splitList = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

function TreksPage() {
  const { data, isLoading, error, refetch } = useGetAdminTreksQuery({ limit: 200 })
  const { data: regionsData } = useGetAdminRegionsQuery({ limit: 100 })
  const [createTrek, { isLoading: isCreating }] = useCreateAdminTrekMutation()
  const [updateTrek, { isLoading: isUpdating }] = useUpdateAdminTrekMutation()
  const [deleteTrek, { isLoading: isDeleting }] = useDeleteAdminTrekMutation()
  const [selectedId, setSelectedId] = useState(null)
  const [selectedSnapshot, setSelectedSnapshot] = useState(null)

  const trekItems = data?.items
  const regionItems = regionsData?.items
  const treks = useMemo(() => (Array.isArray(trekItems) ? trekItems : []), [trekItems])
  const regions = useMemo(() => (Array.isArray(regionItems) ? regionItems : []), [regionItems])
  const isCreatingNew = selectedId === NEW_TREK_ID
  const selectedTrek = treks.find((item) => item._id === selectedId) || null
  const isSaving = isCreating || isUpdating

  const regionOptions = useMemo(
    () => regions.map((item) => ({ label: item.name, value: item._id })),
    [regions],
  )
  const activeTrek =
    isCreatingNew ? null : selectedTrek || selectedSnapshot || treks[0] || null
  const activeTrekId = activeTrek?._id || null
  const formValues = activeTrek
    ? buildTrekForm(activeTrek)
    : createInitialForm(regionOptions[0]?.value || '')

  const handleCreateNew = () => {
    setSelectedId(NEW_TREK_ID)
    setSelectedSnapshot(null)
  }

  const handleSelectTrek = (trek) => {
    setSelectedId(trek._id)
    setSelectedSnapshot(trek)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      name: String(formData.get('name') || ''),
      region: String(formData.get('region') || ''),
      location: String(formData.get('location') || ''),
      description: String(formData.get('description') || ''),
      overview: String(formData.get('overview') || ''),
      image: String(formData.get('image') || ''),
      days: Number(formData.get('days') || 0),
      difficulty: String(formData.get('difficulty') || 'Moderate'),
      bestSeason: String(formData.get('bestSeason') || ''),
      altitude: Number(formData.get('altitude') || 0),
      price: Number(formData.get('price') || 0),
      maxGroupSize: Number(formData.get('maxGroupSize') || 12),
      accommodation: String(formData.get('accommodation') || ''),
      highlights: splitList(formData.get('highlights')),
      included: splitList(formData.get('included')),
      excluded: splitList(formData.get('excluded')),
      equipment: splitList(formData.get('equipment')),
      isActive: formData.get('isActive') === 'on',
    }

    if (activeTrekId) {
      const updated = await updateTrek({ id: activeTrekId, ...payload }).unwrap()
      setSelectedId(updated._id)
      setSelectedSnapshot(updated)
      return
    }

    const created = await createTrek(payload).unwrap()
    setSelectedId(created._id)
    setSelectedSnapshot(created)
  }

  const handleDelete = async () => {
    if (!activeTrekId) return
    const nextTrek = treks.find((item) => item._id !== activeTrekId) || null
    await deleteTrek(activeTrekId).unwrap()
    setSelectedId(nextTrek?._id || NEW_TREK_ID)
    setSelectedSnapshot(nextTrek)
  }

  if (isLoading) return <Loader label="Loading treks..." />

  if (error) {
    return (
      <EmptyState
        title="Treks unavailable"
        description="The trek collection could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  if (!regions.length) {
    return (
      <EmptyState
        title="Create a region first"
        description="Treks require a real region record before they can be saved."
        actions={<a href="/admin/content/regions" className="admin-button mt-6">Add Region</a>}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Treks and packages CMS"
        description="This page renders only saved trek records. Empty, loading, and edit states are all backed by live collections."
        breadcrumbs={['Admin', 'Content', 'Treks']}
        actions={
          <button type="button" className="admin-button" onClick={handleCreateNew}>
            Add Trek
          </button>
        }
      />

      <div className="grid gap-6 2xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <SectionCard title="Saved trek packages" subtitle="All actual trek records currently stored in MongoDB.">
            {treks.length === 0 ? (
              <EmptyState
                title="No treks yet"
                description="Create the first trek package to populate the public trek list and detail pages."
                actionLabel="Add Trek"
                onAction={handleCreateNew}
              />
            ) : (
              <div className="grid gap-4 xl:grid-cols-3">
                {treks.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => handleSelectTrek(item)}
                    className={`rounded-[28px] border bg-white px-5 py-5 text-left ${
                      activeTrekId === item._id ? 'border-sky-300' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <StatusBadge tone={item.isActive ? 'success' : 'warning'}>
                        {item.isActive ? 'Active' : 'Inactive'}
                      </StatusBadge>
                      <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
                        {item.region?.name || 'No region'}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.name}</h3>
                    <p className="mt-3 text-sm text-slate-500">
                      {item.days || 0} days / {item.difficulty || 'Not set'}
                    </p>
                    <p className="mt-4 text-lg font-semibold text-slate-950">
                      {formatAdminCurrency(item.price)}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </SectionCard>

          {activeTrek && (
            <SectionCard
              title="Saved content summary"
              subtitle="This summary reflects the selected trek document only."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Highlights</p>
                  <p className="mt-2 text-sm text-slate-700">
                    {activeTrek.highlights?.length || 0} saved items
                  </p>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Itinerary</p>
                  <p className="mt-2 text-sm text-slate-700">
                    {activeTrek.itinerary?.length || 0} saved days
                  </p>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">FAQs</p>
                  <p className="mt-2 text-sm text-slate-700">
                    {activeTrek.faqs?.length || 0} saved questions
                  </p>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Gallery</p>
                  <p className="mt-2 text-sm text-slate-700">
                    {activeTrek.galleryImages?.length || 0} saved images
                  </p>
                </div>
              </div>
            </SectionCard>
          )}
        </div>

        <div className="space-y-6 2xl:sticky 2xl:top-28 2xl:self-start">
          <SectionCard
            title={activeTrek ? 'Edit trek' : 'Create trek'}
            subtitle="Changes here write directly to the trek collection."
          >
            <form
              key={activeTrekId || NEW_TREK_ID}
              className="grid gap-4"
              onSubmit={handleSubmit}
            >
              <label className="admin-field">
                <span>Package title</span>
                <input
                  name="name"
                  defaultValue={formValues.name}
                  className="admin-input"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="admin-field">
                  <span>Region</span>
                  <select
                    name="region"
                    defaultValue={formValues.region}
                    className="admin-input"
                  >
                    {regionOptions.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="admin-field">
                  <span>Location</span>
                  <input
                    name="location"
                    defaultValue={formValues.location}
                    className="admin-input"
                  />
                </label>
              </div>
              <label className="admin-field">
                <span>Short summary</span>
                <textarea
                  rows="3"
                  name="description"
                  defaultValue={formValues.description}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Overview</span>
                <textarea
                  rows="5"
                  name="overview"
                  defaultValue={formValues.overview}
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
              <div className="grid gap-4 md:grid-cols-2">
                <label className="admin-field">
                  <span>Duration</span>
                  <input
                    name="days"
                    type="number"
                    defaultValue={formValues.days}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Difficulty</span>
                  <select
                    name="difficulty"
                    defaultValue={formValues.difficulty}
                    className="admin-input"
                  >
                    {difficultyOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="admin-field">
                  <span>Best season</span>
                  <input
                    name="bestSeason"
                    defaultValue={formValues.bestSeason}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Altitude</span>
                  <input
                    name="altitude"
                    type="number"
                    defaultValue={formValues.altitude}
                    className="admin-input"
                  />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="admin-field">
                  <span>Price</span>
                  <input
                    name="price"
                    type="number"
                    defaultValue={formValues.price}
                    className="admin-input"
                  />
                </label>
                <label className="admin-field">
                  <span>Max group size</span>
                  <input
                    name="maxGroupSize"
                    type="number"
                    defaultValue={formValues.maxGroupSize}
                    className="admin-input"
                  />
                </label>
              </div>
              <label className="admin-field">
                <span>Accommodation</span>
                <textarea
                  rows="3"
                  name="accommodation"
                  defaultValue={formValues.accommodation}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Highlights</span>
                <input
                  name="highlights"
                  defaultValue={formValues.highlights}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Included services</span>
                <input
                  name="included"
                  defaultValue={formValues.included}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Excluded services</span>
                <input
                  name="excluded"
                  defaultValue={formValues.excluded}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Equipment</span>
                <input
                  name="equipment"
                  defaultValue={formValues.equipment}
                  className="admin-input"
                />
              </label>
              <label className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <input
                  name="isActive"
                  type="checkbox"
                  defaultChecked={formValues.isActive}
                />
                <span className="text-sm font-semibold text-slate-900">Trek is active</span>
              </label>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="admin-button" disabled={isSaving}>
                  {isSaving ? 'Saving...' : activeTrek ? 'Update Trek' : 'Create Trek'}
                </button>
                {activeTrekId && (
                  <button
                    type="button"
                    className="admin-button-secondary"
                    onClick={handleDelete}
                    disabled={isDeleting}
                  >
                    {isDeleting ? 'Deleting...' : 'Delete Trek'}
                  </button>
                )}
              </div>
            </form>
          </SectionCard>

          {activeTrek && (
            <SectionCard title="Public preview" subtitle="Snapshot of the saved trek record.">
              {activeTrek.image ? (
                <img
                  src={resolveAdminAsset(activeTrek.image)}
                  alt={activeTrek.name}
                  className="h-48 w-full rounded-[24px] object-cover"
                />
              ) : (
                <div className="flex h-48 items-center justify-center rounded-[24px] bg-slate-100 text-sm text-slate-500">
                  No image saved
                </div>
              )}
              <div className="mt-4 space-y-3">
                <h3 className="text-2xl font-semibold text-slate-950">{activeTrek.name}</h3>
                <p className="text-sm leading-7 text-slate-600">
                  {activeTrek.overview || activeTrek.description || 'No overview saved yet.'}
                </p>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge tone={activeTrek.isActive ? 'success' : 'warning'}>
                    {activeTrek.isActive ? 'Active' : 'Inactive'}
                  </StatusBadge>
                  <StatusBadge tone="info">
                    {activeTrek.days || 0} days / {activeTrek.difficulty || 'Not set'}
                  </StatusBadge>
                </div>
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  )
}

export default TreksPage
