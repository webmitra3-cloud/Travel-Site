import { Link } from 'react-router-dom'
import { useGetDashboardSummaryQuery } from '../../api/adminApi.js'
import Loader from '../../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PreviewCard from '../components/PreviewCard.jsx'
import SectionCard from '../components/SectionCard.jsx'
import { resolveAdminAsset } from '../utils/adminFormatters.js'

const homepageSources = (metrics = {}) => [
  {
    title: 'Hero slides',
    count: metrics.totalHeroSlides || 0,
    ctaLabel: 'Manage hero slides',
    href: '/admin/content/hero',
  },
  {
    title: 'Active treks',
    count: metrics.totalTreks || 0,
    ctaLabel: 'Manage treks',
    href: '/admin/content/treks',
  },
  {
    title: 'Reviews',
    count: metrics.totalReviews || 0,
    ctaLabel: 'View reviews',
    href: '/admin/content/reviews',
  },
  {
    title: 'Gallery items',
    count: metrics.totalGalleryItems || 0,
    ctaLabel: 'Manage gallery',
    href: '/admin/content/gallery',
  },
]

function HomeCmsPage() {
  const { data, isLoading, error, refetch } = useGetDashboardSummaryQuery()

  if (isLoading) {
    return <Loader label="Loading homepage sources..." />
  }

  if (error) {
    return (
      <EmptyState
        title="Homepage sources unavailable"
        description="The live homepage content summary could not be loaded."
        actionLabel="Retry"
        onAction={refetch}
      />
    )
  }

  const metrics = data?.metrics || {}
  const heroSlides = data?.recentHeroSlides || []
  const treks = data?.recentTreks || []
  const galleryItems = data?.recentGalleryItems || []
  const reviews = data?.recentReviews || []
  const totalContent =
    (metrics.totalHeroSlides || 0) +
    (metrics.totalTreks || 0) +
    (metrics.totalGalleryItems || 0) +
    (metrics.totalReviews || 0)

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content Management"
        title="Homepage content sources"
        description="The homepage pulls from live hero, trek, gallery, and review collections. There is no separate seeded homepage CMS document."
        breadcrumbs={['Admin', 'Content', 'Home Page']}
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {homepageSources(metrics).map((item) => (
          <SectionCard key={item.title} title={item.title} subtitle={`${item.count} saved records`}>
            <Link to={item.href} className="admin-button-secondary">
              {item.ctaLabel}
            </Link>
          </SectionCard>
        ))}
      </section>

      {totalContent === 0 ? (
        <EmptyState
          title="Homepage has no saved content yet"
          description="Add hero slides, treks, gallery items, or traveler reviews to populate the public homepage."
          actions={
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/admin/content/hero" className="admin-button">
                Create Hero Slide
              </Link>
              <Link to="/admin/content/treks" className="admin-button-secondary">
                Add Trek
              </Link>
              <Link to="/admin/content/gallery" className="admin-button-secondary">
                Upload Image
              </Link>
            </div>
          }
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <SectionCard
            title="Hero and trek preview"
            subtitle="Latest saved records currently eligible to appear on the homepage."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {heroSlides.slice(0, 2).map((item) => (
                <PreviewCard
                  key={item._id}
                  title={item.title}
                  description={item.isActive ? 'Active homepage slide' : 'Inactive homepage slide'}
                  status={item.isActive ? 'Published' : 'Draft'}
                  image={resolveAdminAsset(item.image)}
                />
              ))}
              {treks.slice(0, 2).map((item) => (
                <PreviewCard
                  key={item._id}
                  title={item.name}
                  description={`${item.days || 0} days / ${item.difficulty || 'Not set'}`}
                  status={item.isActive ? 'Published' : 'Draft'}
                  image={resolveAdminAsset(item.image)}
                />
              ))}
            </div>
          </SectionCard>

          <div className="space-y-6">
            <SectionCard title="Review feed status" subtitle="Latest traveler feedback stored in MongoDB.">
              {reviews.length === 0 ? (
                <EmptyState
                  title="No reviews yet"
                  description="Completed bookings must submit reviews before this section can appear on the homepage."
                  actions={
                    <Link to="/admin/content/reviews" className="admin-button mt-6">
                      View reviews
                    </Link>
                  }
                />
              ) : (
                <div className="space-y-3">
                  {reviews.slice(0, 3).map((item) => (
                    <article
                      key={item._id}
                      className="rounded-[26px] border border-slate-200 bg-white px-4 py-4"
                    >
                      <p className="font-semibold text-slate-950">
                        {item.user?.name || 'Traveler'}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.comment}</p>
                    </article>
                  ))}
                </div>
              )}
            </SectionCard>

            <SectionCard title="Gallery feed status" subtitle="Most recent gallery assets available for homepage previews.">
              {galleryItems.length === 0 ? (
                <EmptyState
                  title="No gallery items yet"
                  description="Upload images to enable homepage gallery previews."
                  actions={
                    <Link to="/admin/content/gallery" className="admin-button mt-6">
                      Upload Image
                    </Link>
                  }
                />
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {galleryItems.slice(0, 2).map((item) => (
                    <PreviewCard
                      key={item._id}
                      title={item.title}
                      description={item.category || 'Gallery item'}
                      image={resolveAdminAsset(item.image)}
                    />
                  ))}
                </div>
              )}
            </SectionCard>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomeCmsPage
