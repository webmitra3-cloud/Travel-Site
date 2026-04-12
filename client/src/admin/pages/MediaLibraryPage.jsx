import { useMemo, useState } from 'react'
import {
  useGetAdminGalleryQuery,
  useGetAdminHeroSlidesQuery,
  useGetAdminTreksQuery,
} from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { resolveAdminAsset } from '../utils/adminFormatters.js'

const mediaMode = {
  images: {
    title: 'Media library / images',
    description: 'Images derived from saved hero, trek, and gallery records.',
    breadcrumb: 'Images',
  },
  banners: {
    title: 'Media library / banners',
    description: 'Banner-like visuals derived from hero slides and trek cover images.',
    breadcrumb: 'Banners',
  },
  uploads: {
    title: 'Upload manager',
    description: 'Saved assets that currently point to uploaded server files.',
    breadcrumb: 'Upload Manager',
  },
}

const buildMediaItems = ({ galleryItems, heroSlides, treks }) => [
  ...galleryItems.map((item) => ({
    id: `gallery-${item._id}`,
    name: item.title || 'Gallery image',
    tag: 'Gallery',
    alt: item.description || item.category || 'Gallery item',
    usage: 'Public gallery',
    image: item.image,
    category: item.category || 'Gallery',
    source: 'gallery',
    uploaded: item.image?.startsWith('/uploads'),
  })),
  ...heroSlides.map((item) => ({
    id: `hero-${item._id}`,
    name: item.title || 'Hero slide',
    tag: 'Hero',
    alt: item.subtitle || item.description || 'Hero slide',
    usage: 'Homepage hero',
    image: item.image,
    category: 'Hero',
    source: 'hero',
    uploaded: item.image?.startsWith('/uploads'),
  })),
  ...treks.flatMap((item) =>
    [
      item.image
        ? {
            id: `trek-cover-${item._id}`,
            name: `${item.name} cover`,
            tag: 'Trek cover',
            alt: item.description || item.overview || item.name,
            usage: 'Trek list and detail page',
            image: item.image,
            category: item.region?.name || 'Trek',
            source: 'trek',
            uploaded: item.image?.startsWith('/uploads'),
          }
        : null,
      ...(item.galleryImages || []).map((image, index) => ({
        id: `trek-gallery-${item._id}-${index}`,
        name: `${item.name} gallery ${index + 1}`,
        tag: 'Trek gallery',
        alt: item.name,
        usage: 'Trek detail gallery',
        image,
        category: item.region?.name || 'Trek',
        source: 'trek',
        uploaded: image?.startsWith('/uploads'),
      })),
      item.mapImage
        ? {
            id: `trek-map-${item._id}`,
            name: `${item.name} map`,
            tag: 'Route map',
            alt: `${item.name} route map`,
            usage: 'Trek detail page',
            image: item.mapImage,
            category: 'Map',
            source: 'trek',
            uploaded: item.mapImage?.startsWith('/uploads'),
          }
        : null,
      item.elevationChart
        ? {
            id: `trek-elevation-${item._id}`,
            name: `${item.name} elevation`,
            tag: 'Elevation',
            alt: `${item.name} elevation chart`,
            usage: 'Trek detail page',
            image: item.elevationChart,
            category: 'Chart',
            source: 'trek',
            uploaded: item.elevationChart?.startsWith('/uploads'),
          }
        : null,
    ].filter(Boolean),
  ),
]

function MediaLibraryPage({ mode = 'images' }) {
  const config = mediaMode[mode] || mediaMode.images
  const { data: galleryData, isLoading: galleryLoading, error: galleryError } = useGetAdminGalleryQuery()
  const { data: heroData, isLoading: heroLoading, error: heroError } = useGetAdminHeroSlidesQuery()
  const { data: trekData, isLoading: trekLoading, error: trekError } = useGetAdminTreksQuery({ limit: 200 })
  const [selectedId, setSelectedId] = useState(null)

  const isLoading = galleryLoading || heroLoading || trekLoading
  const error = galleryError || heroError || trekError

  const allItems = useMemo(
    () =>
      buildMediaItems({
        galleryItems: galleryData?.items || [],
        heroSlides: heroData?.items || [],
        treks: trekData?.items || [],
      }),
    [galleryData?.items, heroData?.items, trekData?.items],
  )

  const items = useMemo(() => {
    if (mode === 'uploads') return allItems.filter((item) => item.uploaded)
    if (mode === 'banners') return allItems.filter((item) => item.source === 'hero' || item.tag === 'Trek cover')
    return allItems
  }, [allItems, mode])

  const selected = items.find((item) => item.id === selectedId) || items[0] || null

  if (isLoading) return <Loader label="Loading media assets..." />

  if (error) {
    return (
      <EmptyState
        title="Media library unavailable"
        description="Live media sources could not be loaded from the server."
        actionLabel="Refresh"
        onAction={() => window.location.reload()}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Media Library"
        title={config.title}
        description={config.description}
        breadcrumbs={['Admin', 'Media Library', config.breadcrumb]}
      />

      <div className="grid gap-6 2xl:grid-cols-[1.08fr_0.92fr]">
        <SectionCard title="Asset grid" subtitle="Only images referenced by saved records are shown here.">
          {items.length === 0 ? (
            <EmptyState
              title="No assets for this view"
              description="Save hero slides, gallery items, or trek media to populate this library."
              actionLabel="Open gallery manager"
              onAction={() => {
                window.location.href = '/admin/content/gallery'
              }}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="overflow-hidden rounded-[28px] border border-slate-200 bg-white text-left"
                >
                  <img
                    src={resolveAdminAsset(item.image)}
                    alt={item.name}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-950">{item.name}</p>
                      <StatusBadge tone="info">{item.tag}</StatusBadge>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.alt}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title="Asset details" subtitle="Metadata derived from the record currently using this asset.">
          {selected ? (
            <div className="grid gap-4">
              <img
                src={resolveAdminAsset(selected.image)}
                alt={selected.name}
                className="h-56 w-full rounded-[24px] object-cover"
              />
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Category</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">{selected.category}</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Usage</p>
                <p className="mt-2 text-sm text-slate-700">{selected.usage}</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Source</p>
                <p className="mt-2 text-sm text-slate-700">{selected.source}</p>
              </div>
            </div>
          ) : (
            <EmptyState
              title="No asset selected"
              description="Select an asset from the left to inspect its current usage."
              actionLabel="Refresh"
              onAction={() => window.location.reload()}
            />
          )}
        </SectionCard>
      </div>
    </div>
  )
}

export default MediaLibraryPage
