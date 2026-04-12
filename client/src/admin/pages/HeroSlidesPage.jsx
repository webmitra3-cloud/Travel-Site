import { useState } from 'react'
import {
  useCreateAdminHeroSlideMutation,
  useDeleteAdminHeroSlideMutation,
  useGetAdminHeroSlidesQuery,
  useUpdateAdminHeroSlideMutation,
} from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { resolveAdminAsset } from '../utils/adminFormatters.js'

const initialForm = {
  title: '',
  subtitle: '',
  description: '',
  ctaLabel: '',
  ctaHref: '',
  image: '',
  sortOrder: 0,
  isActive: true,
}

const NEW_SLIDE_ID = '__new__'
const buildSlideForm = (slide) => ({
  title: slide.title || '',
  subtitle: slide.subtitle || '',
  description: slide.description || '',
  ctaLabel: slide.ctaLabel || '',
  ctaHref: slide.ctaHref || '',
  image: slide.image || '',
  sortOrder: slide.sortOrder || 0,
  isActive: slide.isActive !== false,
})

function HeroSlidesPage() {
  const { data, isLoading, error, refetch } = useGetAdminHeroSlidesQuery()
  const [createSlide, { isLoading: isCreating }] = useCreateAdminHeroSlideMutation()
  const [updateSlide, { isLoading: isUpdating }] = useUpdateAdminHeroSlideMutation()
  const [deleteSlide, { isLoading: isDeleting }] = useDeleteAdminHeroSlideMutation()
  const [selectedId, setSelectedId] = useState(null)
  const [selectedSnapshot, setSelectedSnapshot] = useState(null)

  const slides = data?.items || []
  const isCreatingNew = selectedId === NEW_SLIDE_ID
  const selectedSlide = slides.find((item) => item._id === selectedId) || null
  const activeSlide = isCreatingNew ? null : selectedSlide || selectedSnapshot || slides[0] || null
  const formValues = activeSlide ? buildSlideForm(activeSlide) : initialForm
  const activeSlideId = activeSlide?._id || null
  const isSaving = isCreating || isUpdating

  const handleCreateNew = () => {
    setSelectedId(NEW_SLIDE_ID)
    setSelectedSnapshot(null)
  }

  const handleSelectSlide = (slide) => {
    setSelectedId(slide._id)
    setSelectedSnapshot(slide)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const payload = {
      title: String(formData.get('title') || ''),
      subtitle: String(formData.get('subtitle') || ''),
      description: String(formData.get('description') || ''),
      ctaLabel: String(formData.get('ctaLabel') || ''),
      ctaHref: String(formData.get('ctaHref') || ''),
      image: String(formData.get('image') || ''),
      sortOrder: Number(formData.get('sortOrder') || 0),
      isActive: formData.get('isActive') === 'on',
    }

    if (activeSlideId) {
      const updated = await updateSlide({ id: activeSlideId, ...payload }).unwrap()
      setSelectedId(updated._id)
      setSelectedSnapshot(updated)
      return
    }

    const created = await createSlide(payload).unwrap()
    setSelectedId(created._id)
    setSelectedSnapshot(created)
  }

  const handleDelete = async () => {
    if (!activeSlideId) return
    const nextSlide = slides.find((item) => item._id !== activeSlideId) || null
    await deleteSlide(activeSlideId).unwrap()
    setSelectedId(nextSlide?._id || NEW_SLIDE_ID)
    setSelectedSnapshot(nextSlide)
  }

  if (isLoading) {
    return <Loader label="Loading hero slides..." />
  }

  if (error) {
    return (
      <EmptyState
        title="Hero manager unavailable"
        description="Hero slide records could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Hero slide manager"
        description="Only saved hero slide records are shown here. Create, update, or remove homepage slides directly against the live collection."
        breadcrumbs={['Admin', 'Content', 'Hero Slides']}
        actions={
          <button type="button" className="admin-button" onClick={handleCreateNew}>
            Create Hero Slide
          </button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="All slides" subtitle="Live hero slides from MongoDB.">
          {slides.length === 0 ? (
            <EmptyState
              title="No hero slides yet"
              description="Create the first homepage slide to populate the public hero carousel."
              actionLabel="Create Hero Slide"
              onAction={handleCreateNew}
            />
          ) : (
            <div className="grid gap-4 xl:grid-cols-2">
              {slides.map((slide) => (
                <button
                  key={slide._id}
                  type="button"
                  onClick={() => handleSelectSlide(slide)}
                  className={`overflow-hidden rounded-[30px] border bg-white text-left ${
                    activeSlideId === slide._id ? 'border-sky-300' : 'border-slate-200'
                  }`}
                >
                  {slide.image ? (
                    <img
                      src={resolveAdminAsset(slide.image)}
                      alt={slide.title}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-slate-100 text-sm text-slate-500">
                      No image saved
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <StatusBadge tone={slide.isActive ? 'success' : 'warning'}>
                        {slide.isActive ? 'Active' : 'Inactive'}
                      </StatusBadge>
                      <StatusBadge tone="info">Order {slide.sortOrder || 0}</StatusBadge>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-slate-950">{slide.title}</h3>
                    {slide.subtitle && (
                      <p className="mt-3 text-sm leading-7 text-slate-600">{slide.subtitle}</p>
                    )}
                    {slide.ctaLabel && (
                      <p className="mt-4 text-xs uppercase tracking-[0.22em] text-slate-400">
                        CTA: {slide.ctaLabel}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard
          title={activeSlide ? 'Edit slide' : 'Create slide'}
          subtitle="Changes here are written to the real hero slide collection."
        >
          <form
            key={activeSlideId || NEW_SLIDE_ID}
            className="grid gap-4"
            onSubmit={handleSubmit}
          >
            <label className="admin-field">
              <span>Slide title</span>
              <input
                name="title"
                defaultValue={formValues.title}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Slide subtitle</span>
              <textarea
                rows="4"
                name="subtitle"
                defaultValue={formValues.subtitle}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Description</span>
              <textarea
                rows="3"
                name="description"
                defaultValue={formValues.description}
                className="admin-input"
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="admin-field">
                <span>CTA text</span>
                <input
                  name="ctaLabel"
                  defaultValue={formValues.ctaLabel}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>CTA link</span>
                <input
                  name="ctaHref"
                  defaultValue={formValues.ctaHref}
                  className="admin-input"
                />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="admin-field">
                <span>Image URL or upload path</span>
                <input
                  name="image"
                  defaultValue={formValues.image}
                  className="admin-input"
                />
              </label>
              <label className="admin-field">
                <span>Sort order</span>
                <input
                  name="sortOrder"
                  type="number"
                  defaultValue={formValues.sortOrder}
                  className="admin-input"
                />
              </label>
            </div>
            <label className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <input
                name="isActive"
                type="checkbox"
                defaultChecked={formValues.isActive}
              />
              <span className="text-sm font-semibold text-slate-900">Slide is active</span>
            </label>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="admin-button" disabled={isSaving}>
                {isSaving ? 'Saving...' : activeSlide ? 'Update Slide' : 'Create Slide'}
              </button>
              {activeSlideId && (
                <button
                  type="button"
                  className="admin-button-secondary"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete Slide'}
                </button>
              )}
            </div>
          </form>
        </SectionCard>
      </div>
    </div>
  )
}

export default HeroSlidesPage
