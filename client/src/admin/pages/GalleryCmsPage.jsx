import { useState } from 'react'
import {
  useCreateAdminGalleryItemMutation,
  useDeleteAdminGalleryItemMutation,
  useGetAdminGalleryQuery,
  useUpdateAdminGalleryItemMutation,
} from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { resolveAdminAsset } from '../utils/adminFormatters.js'

const initialForm = {
  title: '',
  category: '',
  description: '',
  image: '',
  isFeatured: false,
}

const NEW_GALLERY_ITEM_ID = '__new__'
const buildGalleryForm = (item) => ({
  title: item.title || '',
  category: item.category || '',
  description: item.description || '',
  image: item.image || '',
  isFeatured: item.isFeatured === true,
})

function GalleryCmsPage() {
  const { data, isLoading, error, refetch } = useGetAdminGalleryQuery()
  const [createItem, { isLoading: isCreating }] = useCreateAdminGalleryItemMutation()
  const [updateItem, { isLoading: isUpdating }] = useUpdateAdminGalleryItemMutation()
  const [deleteItem, { isLoading: isDeleting }] = useDeleteAdminGalleryItemMutation()
  const [selectedId, setSelectedId] = useState(null)
  const [selectedSnapshot, setSelectedSnapshot] = useState(null)

  const items = data?.items || []
  const isCreatingNew = selectedId === NEW_GALLERY_ITEM_ID
  const selectedItem = items.find((item) => item._id === selectedId) || null
  const activeItem = isCreatingNew ? null : selectedItem || selectedSnapshot || items[0] || null
  const formValues = activeItem ? buildGalleryForm(activeItem) : initialForm
  const activeItemId = activeItem?._id || null
  const isSaving = isCreating || isUpdating

  const handleCreateNew = () => {
    setSelectedId(NEW_GALLERY_ITEM_ID)
    setSelectedSnapshot(null)
  }

  const handleSelectItem = (item) => {
    setSelectedId(item._id)
    setSelectedSnapshot(item)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      title: String(formData.get('title') || ''),
      category: String(formData.get('category') || ''),
      description: String(formData.get('description') || ''),
      image: String(formData.get('image') || ''),
      isFeatured: formData.get('isFeatured') === 'on',
    }

    if (activeItemId) {
      const updated = await updateItem({ id: activeItemId, ...payload }).unwrap()
      setSelectedId(updated._id)
      setSelectedSnapshot(updated)
      return
    }
    const created = await createItem(payload).unwrap()
    setSelectedId(created._id)
    setSelectedSnapshot(created)
  }

  const handleDelete = async () => {
    if (!activeItemId) return
    const nextItem = items.find((item) => item._id !== activeItemId) || null
    await deleteItem(activeItemId).unwrap()
    setSelectedId(nextItem?._id || NEW_GALLERY_ITEM_ID)
    setSelectedSnapshot(nextItem)
  }

  if (isLoading) return <Loader label="Loading gallery items..." />

  if (error) {
    return (
      <EmptyState
        title="Gallery unavailable"
        description="The gallery collection could not be loaded from the server."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Gallery CMS"
        description="This page shows only actual saved gallery items. Empty and edit states map directly to the gallery collection."
        breadcrumbs={['Admin', 'Content', 'Gallery']}
        actions={
          <button type="button" className="admin-button" onClick={handleCreateNew}>
            Upload Image
          </button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard title="Gallery preview grid" subtitle="Live gallery items from MongoDB.">
          {items.length === 0 ? (
            <EmptyState
              title="No gallery items yet"
              description="Upload the first image to populate the public gallery."
              actionLabel="Upload Image"
              onAction={handleCreateNew}
            />
          ) : (
            <div className="admin-masonry-grid">
              {items.map((item, index) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className={`overflow-hidden rounded-[28px] border bg-white text-left ${
                    index % 3 === 0 ? 'md:row-span-2' : ''
                  } ${activeItemId === item._id ? 'border-sky-300' : 'border-slate-200'}`}
                >
                  {item.image ? (
                    <img
                      src={resolveAdminAsset(item.image)}
                      alt={item.title}
                      className={`w-full object-cover ${index % 3 === 0 ? 'h-[340px]' : 'h-[220px]'}`}
                    />
                  ) : (
                    <div
                      className={`flex w-full items-center justify-center bg-slate-100 text-sm text-slate-500 ${
                        index % 3 === 0 ? 'h-[340px]' : 'h-[220px]'
                      }`}
                    >
                      No image saved
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                      </div>
                      {item.isFeatured && <StatusBadge tone="violet">Featured</StatusBadge>}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard
          title={activeItem ? 'Edit gallery item' : 'Create gallery item'}
          subtitle="Changes here are written to the real gallery collection."
        >
          <form
            key={activeItemId || NEW_GALLERY_ITEM_ID}
            className="grid gap-4"
            onSubmit={handleSubmit}
          >
            <label className="admin-field">
              <span>Image title</span>
              <input
                name="title"
                defaultValue={formValues.title}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Category</span>
              <input
                name="category"
                defaultValue={formValues.category}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Description</span>
              <textarea
                rows="4"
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
            <label className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <input
                name="isFeatured"
                type="checkbox"
                defaultChecked={formValues.isFeatured}
              />
              <span className="text-sm font-semibold text-slate-900">Mark as featured</span>
            </label>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="admin-button" disabled={isSaving}>
                {isSaving ? 'Saving...' : activeItem ? 'Update Image' : 'Create Image'}
              </button>
              {activeItemId && (
                <button
                  type="button"
                  className="admin-button-secondary"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete Image'}
                </button>
              )}
            </div>
          </form>
        </SectionCard>
      </div>
    </div>
  )
}

export default GalleryCmsPage
