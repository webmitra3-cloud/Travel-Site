import { useGetGalleryQuery } from '../api/galleryApi.js'
import Loader from '../components/Loader.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { getLocalizedField, translateKnownTerm } from '../utils/localize.js'

const copyByLanguage = {
  en: {
    heroEyebrow: 'Gallery',
    heroTitle: 'Travel moments from the trail',
    heroBody:
      'A visual collection of actual departures, viewpoint mornings, mountain trails, village stays, and expedition support across our trekking regions.',
    loadError: 'Unable to load gallery items right now.',
    empty: 'No gallery items have been published yet.',
    introEyebrow: 'Visual stories',
    introTitle: 'Scenes from recent journeys',
    introBody:
      'This page renders only saved gallery records. When the gallery is empty, it stays intentionally empty.',
  },
  hi: {
    heroEyebrow: 'गैलरी',
    heroTitle: 'ट्रेल से यात्रा के पल',
    heroBody: 'यहां केवल वास्तविक गैलरी रिकॉर्ड दिखाए जाते हैं।',
    loadError: 'इस समय गैलरी आइटम लोड नहीं हो सके।',
    empty: 'अभी तक कोई गैलरी आइटम प्रकाशित नहीं हुआ है।',
    introEyebrow: 'दृश्य कहानियां',
    introTitle: 'हाल की यात्राओं के दृश्य',
    introBody: 'गैलरी खाली होने पर यह पेज खाली ही रहेगा, डेमो चित्र नहीं दिखाए जाएंगे।',
  },
  ne: {
    heroEyebrow: 'ग्यालरी',
    heroTitle: 'पदममार्गका यात्रा पलहरू',
    heroBody: 'यहाँ केवल वास्तविक ग्यालरी रेकर्डहरू देखाइन्छन्।',
    loadError: 'अहिले ग्यालरी सामग्री लोड गर्न सकिएन।',
    empty: 'अहिलेसम्म कुनै ग्यालरी सामग्री प्रकाशित गरिएको छैन।',
    introEyebrow: 'दृश्य कथा',
    introTitle: 'हालका यात्राका दृश्य',
    introBody: 'ग्यालरी खाली भएमा यो पृष्ठ जानाजानी खाली नै रहनेछ।',
  },
  ja: {
    heroEyebrow: 'ギャラリー',
    heroTitle: 'トレイルから届く旅の瞬間',
    heroBody: 'ここには保存済みの実際のギャラリー記録だけが表示されます。',
    loadError: '現在ギャラリー項目を読み込めません。',
    empty: 'まだ公開されたギャラリー項目はありません。',
    introEyebrow: 'ビジュアルストーリー',
    introTitle: '最近の旅の風景',
    introBody: 'ギャラリーが空の場合、このページは空のまま表示されます。',
  },
  zh: {
    heroEyebrow: '图库',
    heroTitle: '来自山路的旅行瞬间',
    heroBody: '这里只显示已保存的真实图库记录。',
    loadError: '当前无法加载图库内容。',
    empty: '目前还没有已发布的图库内容。',
    introEyebrow: '视觉故事',
    introTitle: '近期旅程的场景',
    introBody: '当图库为空时，此页面将保持为空，不会展示演示图片。',
  },
}

function Gallery() {
  const { language } = useLanguage()
  const copy = copyByLanguage[language] || copyByLanguage.en
  const { data, isLoading, error } = useGetGalleryQuery()
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const rawItems = data?.items ?? data?.data?.items ?? data?.data ?? data
  const items = Array.isArray(rawItems) ? rawItems : []
  const resolveImage = (src) => (src?.startsWith('/uploads') ? `${apiBase}${src}` : src)

  if (isLoading) {
    return (
      <div className="bg-glacier py-16">
        <div className="container-shell">
          <Loader />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-glacier">
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80"
          alt={copy.heroEyebrow}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="container-shell relative py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-200">
            {copy.heroEyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">
            {copy.heroBody}
          </p>
        </div>
      </section>

      <section className="relative -mt-10 pb-16">
        <div className="container-shell">
          {error && (
            <div className="mb-8 border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
              {copy.loadError}
            </div>
          )}

          <div className="travel-panel p-6 md:p-8">
            <p className="section-eyebrow">{copy.introEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl text-ink">{copy.introTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              {copy.introBody}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="mt-8 travel-panel p-8 text-sm text-slate-600">{copy.empty}</div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item, index) => {
                const title = getLocalizedField(item, 'title', language, item.title)
                const category = translateKnownTerm(
                  getLocalizedField(item, 'category', language, item.category),
                  language,
                )
                const description = getLocalizedField(
                  item,
                  'description',
                  language,
                  item.description,
                )

                return (
                  <article
                    key={item._id || item.id || item.title}
                    className={`travel-card ${index === 0 ? 'xl:col-span-2' : ''}`}
                  >
                    <img
                      src={resolveImage(item.image)}
                      alt={title}
                      className={`w-full object-cover ${index === 0 ? 'h-[420px]' : 'h-[320px]'}`}
                    />
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
                        {category}
                      </p>
                      <h2 className="mt-3 font-display text-3xl text-ink">{title}</h2>
                      {description && (
                        <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Gallery
