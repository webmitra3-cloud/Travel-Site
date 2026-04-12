import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useGetRegionsQuery, useGetTreksQuery } from '../api/trekApi.js'
import { useGetReviewsQuery } from '../api/reviewApi.js'
import { useGetGalleryQuery } from '../api/galleryApi.js'
import { useGetHeroSlidesQuery } from '../api/heroApi.js'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { translateKnownTerm } from '../utils/localize.js'

const trimText = (text, limit = 130) => {
  if (!text) return ''
  return text.length > limit ? `${text.slice(0, limit).trim()}...` : text
}

const copyByLanguage = {
  en: { heroEyebrow: 'Tailormade Himalayan journeys', heroAlt: 'Plan Your Journey', destination: 'Destination', searchEyebrow: 'Find your next journey', searchTitle: 'Search by route, region, or travel season', searchBody: 'Browse our trekking catalog with simple planning, clear destinations, and direct access to your preferred routes.', searchPlaceholder: 'Search treks or destinations', searchButton: 'Search', topRated: 'Top rated', recommended: 'Recommended Treks', recommendedBody: 'Signature packages selected for guests looking for trusted planning and reliable departures.', viewAll: 'View all packages', offer: 'Offer', pride: 'We work together with pride', prideTitle: 'Adventure travel, group departures, and more', prideBody: 'Beyond standard treks, we arrange private departures, premium escapes, pilgrimage routes, and group journeys.', custom: 'Request a custom trip', galleryEyebrow: 'Delightful moments', galleryTitle: 'Gallery Preview', galleryBody: 'Travel moments from mountain trails, viewpoint mornings, cultural stops, and arrival days.', galleryView: 'View full gallery', guests: 'Happy guests', guestTitle: 'Customer Reviews', guestBody: 'Based on guest feedback from recent departures and guided trekking packages.', guestLabel: 'Everest Encounter Guest', avg: 'Average rating', reviewWord: 'reviews available', aboutEyebrow: 'About Everest Encounter', aboutTitle: 'A classic Nepal travel company approach for modern treks', aboutBody: 'Everest Encounter is built for travelers who want traditional tour-operator confidence with flexible trekking design.', aboutPrimary: 'Why choose us', aboutSecondary: 'Browse treks', ctaEyebrow: 'Book your tour today', ctaTitle: 'Start planning your next Himalayan departure', ctaBody: 'Tell us your preferred region, travel dates, and group size. We will help shape a trek that fits your schedule and budget.', ctaPrimary: 'Explore packages', ctaSecondary: 'Request trip', prev: 'Prev', next: 'Next', more: 'Read more', now: 'Book now' },
  hi: { heroEyebrow: 'आपके लिए तैयार हिमालयी यात्राएँ', heroAlt: 'यात्रा योजना बनाएँ', destination: 'गंतव्य', searchEyebrow: 'अपनी अगली यात्रा खोजें', searchTitle: 'मार्ग, क्षेत्र या मौसम के अनुसार खोजें', searchBody: 'सरल योजना, स्पष्ट गंतव्य और सीधे मार्ग चयन के साथ हमारा ट्रेक कैटलॉग देखें।', searchPlaceholder: 'ट्रेक या गंतव्य खोजें', searchButton: 'खोजें', topRated: 'शीर्ष रेटेड', recommended: 'सुझाए गए ट्रेक', recommendedBody: 'विश्वसनीय योजना चाहने वाले मेहमानों के लिए चुने गए विशेष पैकेज।', viewAll: 'सभी पैकेज देखें', offer: 'ऑफ़र', pride: 'हम गर्व से साथ काम करते हैं', prideTitle: 'एडवेंचर यात्रा, समूह प्रस्थान और उससे आगे', prideBody: 'मानक ट्रेक से आगे हम निजी प्रस्थान, प्रीमियम छुट्टियाँ और समूह यात्राएँ भी आयोजित करते हैं।', custom: 'कस्टम यात्रा अनुरोध करें', galleryEyebrow: 'यादगार पल', galleryTitle: 'गैलरी पूर्वावलोकन', galleryBody: 'पर्वतीय मार्गों, दृश्य बिंदुओं और सांस्कृतिक पड़ावों के कुछ पल।', galleryView: 'पूरी गैलरी देखें', guests: 'खुश यात्री', guestTitle: 'ग्राहक समीक्षाएँ', guestBody: 'हाल की यात्राओं और निर्देशित ट्रेक पैकेजों की प्रतिक्रिया पर आधारित।', guestLabel: 'Everest Encounter अतिथि', avg: 'औसत रेटिंग', reviewWord: 'समीक्षाएँ उपलब्ध', aboutEyebrow: 'Everest Encounter के बारे में', aboutTitle: 'आधुनिक ट्रेक के लिए क्लासिक नेपाल ट्रैवल कंपनी दृष्टिकोण', aboutBody: 'यह उन यात्रियों के लिए बना है जो पारंपरिक टूर ऑपरेटर का भरोसा और कस्टम ट्रेकिंग की लचीलापन चाहते हैं।', aboutPrimary: 'हमें क्यों चुनें', aboutSecondary: 'ट्रेक देखें', ctaEyebrow: 'आज ही अपना टूर बुक करें', ctaTitle: 'अपनी अगली हिमालयी यात्रा की योजना शुरू करें', ctaBody: 'अपना क्षेत्र, यात्रा तिथि और समूह आकार बताइए। हम आपके लिए सही ट्रेक तैयार करने में मदद करेंगे।', ctaPrimary: 'पैकेज देखें', ctaSecondary: 'यात्रा अनुरोध', prev: 'पिछला', next: 'अगला', more: 'और पढ़ें', now: 'अभी बुक करें' },
  ne: { heroEyebrow: 'तपाईंका लागि तयार हिमाली यात्राहरू', heroAlt: 'यात्रा योजना बनाउनुहोस्', destination: 'गन्तव्य', searchEyebrow: 'अर्को यात्रा खोज्नुहोस्', searchTitle: 'मार्ग, क्षेत्र वा मौसमअनुसार खोज्नुहोस्', searchBody: 'सरल योजना, स्पष्ट गन्तव्य र रोजेका मार्गमा सिधा पहुँचसहित ट्रेक सूची हेर्नुहोस्।', searchPlaceholder: 'ट्रेक वा गन्तव्य खोज्नुहोस्', searchButton: 'खोज्नुहोस्', topRated: 'उच्च मूल्याङ्कन', recommended: 'सिफारिस गरिएका ट्रेक', recommendedBody: 'विश्वसनीय योजना चाहने पाहुनाका लागि छानिएका विशेष प्याकेजहरू।', viewAll: 'सबै प्याकेज हेर्नुहोस्', offer: 'अफर', pride: 'हामी गर्वका साथ सँगै काम गर्छौँ', prideTitle: 'साहसिक यात्रा, समूह प्रस्थान र अझ धेरै', prideBody: 'साधारण ट्रेकभन्दा बाहिर हामी निजी प्रस्थान र समूह कार्यक्रम पनि तयार गर्छौँ।', custom: 'कस्टम यात्रा अनुरोध गर्नुहोस्', galleryEyebrow: 'रमाइला पलहरू', galleryTitle: 'ग्यालरी झलक', galleryBody: 'पदमार्ग, दृश्य बिन्दु र सांस्कृतिक विश्रामका केही पलहरू।', galleryView: 'पूरै ग्यालरी हेर्नुहोस्', guests: 'खुसी पाहुना', guestTitle: 'ग्राहक समीक्षा', guestBody: 'हालका प्रस्थान र निर्देशित ट्रेक प्याकेजबाट प्राप्त प्रतिक्रिया।', guestLabel: 'Everest Encounter पाहुना', avg: 'औसत मूल्याङ्कन', reviewWord: 'समीक्षा उपलब्ध', aboutEyebrow: 'Everest Encounter बारे', aboutTitle: 'आधुनिक ट्रेकका लागि क्लासिक नेपाल ट्राभल कम्पनी शैली', aboutBody: 'परम्परागत टुर अपरेटरको भरोसा र कस्टम ट्रेक डिजाइनको लचिलोपन चाहने यात्रुका लागि तयार गरिएको हो।', aboutPrimary: 'हामीलाई किन रोज्ने', aboutSecondary: 'ट्रेक हेर्नुहोस्', ctaEyebrow: 'आजै आफ्नो टुर बुक गर्नुहोस्', ctaTitle: 'अर्को हिमाली प्रस्थानको योजना सुरु गर्नुहोस्', ctaBody: 'क्षेत्र, यात्रा मिति र समूह आकार बताउनुहोस्। हामी मिल्दो ट्रेक बनाउन मद्दत गर्छौँ।', ctaPrimary: 'प्याकेज हेर्नुहोस्', ctaSecondary: 'यात्रा अनुरोध', prev: 'अघिल्लो', next: 'अर्को', more: 'थप पढ्नुहोस्', now: 'अहिले बुक गर्नुहोस्' },
  ja: { heroEyebrow: 'オーダーメイドのヒマラヤ旅', heroAlt: '旅を計画する', destination: '目的地', searchEyebrow: '次の旅を探す', searchTitle: 'ルート、地域、季節で検索', searchBody: 'わかりやすい目的地と行程で、希望のルートを簡単に探せます。', searchPlaceholder: 'トレックや目的地を検索', searchButton: '検索', topRated: '高評価', recommended: 'おすすめトレック', recommendedBody: '信頼できる計画を求める旅行者向けに選んだ人気プランです。', viewAll: 'すべてのパッケージを見る', offer: 'おすすめ', pride: '誇りを持ってご案内します', prideTitle: 'アドベンチャー旅行、団体出発、そのほかも', prideBody: '標準的なトレックに加えて、プライベート出発や団体旅行も手配します。', custom: 'カスタム旅程を依頼する', galleryEyebrow: '旅のひととき', galleryTitle: 'ギャラリープレビュー', galleryBody: '山道、展望地、文化的な立ち寄りの写真です。', galleryView: 'ギャラリー全体を見る', guests: '満足したお客様', guestTitle: 'お客様の声', guestBody: '最近の出発やガイド付きトレックからの感想です。', guestLabel: 'Everest Encounter ゲスト', avg: '平均評価', reviewWord: '件のレビュー', aboutEyebrow: 'Everest Encounter について', aboutTitle: '現代のトレックに合う、伝統的なネパール旅行会社の考え方', aboutBody: '伝統的なツアー会社の安心感と柔軟なトレック設計を両立したい旅行者のための会社です。', aboutPrimary: '選ばれる理由', aboutSecondary: 'トレックを見る', ctaEyebrow: '今すぐツアーを予約', ctaTitle: '次のヒマラヤ出発を計画しましょう', ctaBody: '希望地域、旅行日、人数をお知らせください。最適な旅程作りをお手伝いします。', ctaPrimary: 'パッケージを見る', ctaSecondary: '旅行依頼', prev: '前へ', next: '次へ', more: '詳しく見る', now: '今すぐ予約' },
  zh: { heroEyebrow: '定制喜马拉雅旅程', heroAlt: '规划旅程', destination: '目的地', searchEyebrow: '寻找您的下一段旅程', searchTitle: '按路线、地区或季节搜索', searchBody: '用清晰的目的地和路线信息，快速找到适合您的徒步项目。', searchPlaceholder: '搜索徒步或目的地', searchButton: '搜索', topRated: '高评分', recommended: '推荐徒步', recommendedBody: '为希望获得可靠规划的游客精选的热门行程。', viewAll: '查看全部行程', offer: '推荐', pride: '我们以专业为荣', prideTitle: '探险旅行、团队出发及更多', prideBody: '除了标准徒步，我们还安排私人出发和团体旅程。', custom: '申请定制旅程', galleryEyebrow: '美好瞬间', galleryTitle: '图库预览', galleryBody: '来自山路、观景点和文化停留的旅途片段。', galleryView: '查看完整图库', guests: '满意游客', guestTitle: '客户评价', guestBody: '基于近期出发和向导徒步项目的真实反馈。', guestLabel: 'Everest Encounter 客人', avg: '平均评分', reviewWord: '条评价', aboutEyebrow: '关于 Everest Encounter', aboutTitle: '适合现代徒步的传统尼泊尔旅行公司方式', aboutBody: '面向既重视传统旅行社可靠性，又需要灵活定制徒步方案的旅行者。', aboutPrimary: '为什么选择我们', aboutSecondary: '浏览徒步项目', ctaEyebrow: '今天就开始预订', ctaTitle: '开始规划您的下一次喜马拉雅出发', ctaBody: '告诉我们您的地区、出发时间和人数，我们会为您匹配合适的行程。', ctaPrimary: '查看行程', ctaSecondary: '行程申请', prev: '上一张', next: '下一张', more: '查看详情', now: '立即预订' },
}

function Home() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('all')
  const [activeSlide, setActiveSlide] = useState(0)
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const copy = copyByLanguage[language] || copyByLanguage.en

  const { data: treksData } = useGetTreksQuery()
  const { data: regionsData } = useGetRegionsQuery()
  const { data: reviewsData } = useGetReviewsQuery()
  const { data: galleryData } = useGetGalleryQuery()
  const { data: heroData } = useGetHeroSlidesQuery()

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const resolveImage = useCallback(
    (src) => (src?.startsWith('/uploads') ? `${apiBase}${src}` : src),
    [apiBase],
  )

  const rawTreks =
    treksData?.items ?? treksData?.data?.items ?? treksData?.data ?? treksData
  const rawRegions =
    regionsData?.items ??
    regionsData?.data?.items ??
    regionsData?.data ??
    regionsData
  const rawGallery = galleryData?.items ?? galleryData?.data?.items ?? galleryData

  const treks = useMemo(() => (Array.isArray(rawTreks) ? rawTreks : []), [rawTreks])
  const regions = useMemo(() => (Array.isArray(rawRegions) ? rawRegions : []), [rawRegions])
  const reviews = useMemo(() => {
    const rawReviews = reviewsData?.data ?? reviewsData ?? []
    return Array.isArray(rawReviews) ? rawReviews : []
  }, [reviewsData])
  const galleryItems = useMemo(
    () => (Array.isArray(rawGallery) ? rawGallery : []),
    [rawGallery],
  )
  const heroItems = useMemo(() => {
    const rawHero = heroData?.items ?? heroData?.data?.items ?? heroData ?? []
    return Array.isArray(rawHero) ? rawHero : []
  }, [heroData])

  const slides = useMemo(
    () =>
      heroItems.map((item) => ({
        title: item.title,
        subtitle: item.subtitle || item.description || '',
        image: resolveImage(item.image),
        ctaLabel: item.ctaLabel || copy.viewAll,
        ctaHref: item.ctaHref || '/treks',
      })),
    [copy.viewAll, heroItems, resolveImage],
  )

  const featuredTreks = useMemo(() => treks.slice(0, 4), [treks])
  const featuredGallery = useMemo(() => galleryItems.slice(0, 5), [galleryItems])
  const destinationCards = useMemo(() => {
    return regions.slice(0, 4).map((item) => ({
      id: item.id || item._id || item.slug || item.name,
      name: item.name,
      description: item.description || 'Details will appear after this region is updated.',
      image: resolveImage(item.image),
    }))
  }, [regions, resolveImage])

  const liveContentCards = useMemo(
    () =>
      featuredTreks.slice(0, 3).map((trek) => ({
        id: trek.id || trek._id,
        title: trek.name,
        body: trek.overview || trek.description || 'Summary will appear after this trek is updated.',
        image: resolveImage(trek.image),
        href: `/treks/${trek.id || trek._id || 1}`,
      })),
    [featuredTreks, resolveImage],
  )

  const catalogHighlights = useMemo(
    () => [
      `${treks.length} live trek package${treks.length === 1 ? '' : 's'} published.`,
      `${regions.length} saved destination region${regions.length === 1 ? '' : 's'} available to browse.`,
      `${galleryItems.length} gallery image${galleryItems.length === 1 ? '' : 's'} currently visible.`,
      `${reviews.length} traveler review${reviews.length === 1 ? '' : 's'} collected so far.`,
    ],
    [galleryItems.length, regions.length, reviews.length, treks.length],
  )

  const liveCatalogPoints = useMemo(
    () =>
      featuredTreks.slice(0, 4).map((trek) => ({
        id: trek.id || trek._id,
        label: `${trek.name} / ${translateKnownTerm(trek.region?.name || trek.region || 'Region not set', language)} / ${trek.days || 0} ${translateKnownTerm('Days', language) || 'Days'}`,
      })),
    [featuredTreks, language],
  )

  const averageRating = reviews.length
    ? reviews.reduce((total, item) => total + Number(item.rating || 5), 0) / reviews.length
    : 0

  const reviewCards = reviews.slice(0, 3)

  const tourStats = [
    { label: 'Treks', value: treks.length },
    { label: 'Destinations', value: regions.length },
    { label: 'Reviews', value: reviews.length },
    { label: 'Adventures', value: featuredTreks.length },
  ]

  useEffect(() => {
    if (slides.length <= 1) {
      return undefined
    }

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 6500)

    return () => clearInterval(interval)
  }, [slides.length])

  const safeActiveSlide = slides.length ? activeSlide % slides.length : 0
  const currentSlide = slides[safeActiveSlide] || null

  const handleSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set('search', query)
    if (region !== 'all') params.set('region', region)
    navigate(`/treks?${params.toString()}`)
  }

  return (
    <div className="bg-glacier">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {currentSlide?.image ? (
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[linear-gradient(135deg,#0f172a,#1e3a8a)]" />
          )}
          <div className="absolute inset-0 bg-slate-950/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-900/40 to-transparent" />
        </div>

        <div className="container-shell relative flex min-h-[72vh] items-center py-20">
          <div className="max-w-3xl text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-200">
              {copy.heroEyebrow}
            </p>
            <h1 className="mt-5 font-display text-5xl leading-tight md:text-6xl">
              {currentSlide?.title || 'Live hero content will appear here after slides are created.'}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
              {currentSlide?.subtitle || 'Create a hero slide from the admin panel to populate this section with real content.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to={currentSlide?.ctaHref || '/treks'} className="travel-button">
                {currentSlide?.ctaLabel || copy.viewAll}
              </Link>
              <a
                href="mailto:info@everestencounter.com?subject=Custom%20Trek%20Planning"
                className="travel-button-outline"
              >
                {copy.heroAlt}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 z-10">
          <div className="container-shell flex items-center justify-between">
            <div className="hidden gap-2 md:flex">
              {slides.map((slide, index) => (
                <button
                    key={slide.title}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    className={`h-3 w-10 border border-white/40 transition ${
                    index === safeActiveSlide ? 'bg-white' : 'bg-white/20'
                  }`}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>

            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                }
                disabled={slides.length <= 1}
                className="border border-white/35 bg-white/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-ink"
              >
                {copy.prev}
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                disabled={slides.length <= 1}
                className="border border-white/35 bg-white/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-ink"
              >
                {copy.next}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-12 pb-8">
        <div className="container-shell space-y-6">
          <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {destinationCards.length > 0 ? (
                destinationCards.map((item) => (
                  <Link
                    key={item.id}
                    to={`/treks?region=${encodeURIComponent(item.name)}`}
                    className="group relative h-44 overflow-hidden border-[5px] border-white bg-slate-200 shadow-float"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full bg-[linear-gradient(135deg,#0f172a,#475569)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
                        {copy.destination}
                      </p>
                      <h2 className="mt-2 font-display text-2xl">{item.name}</h2>
                      <p className="mt-2 text-sm text-white/75">{trimText(item.description, 65)}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full border-[5px] border-white bg-white p-6 text-sm text-slate-600 shadow-float">
                  No destination records have been saved yet.
                </div>
              )}
            </div>

            <div className="overflow-hidden bg-pine shadow-float">
              <div className="grid h-full grid-cols-2">
                {tourStats.map((stat) => (
                  <div key={stat.label} className="travel-stat">
                    <p className="text-3xl font-semibold">{stat.value}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/75">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="travel-panel p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="section-eyebrow">{copy.searchEyebrow}</p>
                <h2 className="mt-3 font-display text-3xl text-ink">
                  {copy.searchTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {copy.searchBody}
                </p>
              </div>

              <form
                onSubmit={handleSearch}
                className="grid gap-4 md:grid-cols-[1.2fr_1fr_auto]"
              >
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="travel-input"
                />
                <select
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  className="travel-select"
                >
                  <option value="all">{t('common.allRegions')}</option>
                  {regions.map((item) => (
                    <option key={item.id || item._id || item.name} value={item.name || item.slug}>
                      {translateKnownTerm(item.name, language)}
                    </option>
                  ))}
                </select>
                <button type="submit" className="travel-button">
                  {copy.searchButton}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-eyebrow">{copy.topRated}</p>
              <h2 className="section-title">{copy.recommended}</h2>
              <p className="section-copy">
                {copy.recommendedBody}
              </p>
            </div>

            <Link to="/treks" className="travel-link">
              {copy.viewAll}
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredTreks.length > 0 ? (
              featuredTreks.map((trek) => (
                <article key={trek.id || trek._id} className="travel-card">
                  <div className="relative h-64 overflow-hidden">
                    {trek.image ? (
                      <img
                        src={resolveImage(trek.image)}
                        alt={trek.name}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full bg-[linear-gradient(135deg,#0f172a,#334155)]" />
                    )}
                  <div className="absolute left-4 top-4 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-alpine">
                    {translateKnownTerm(trek.region?.name || trek.region || 'Region not set', language)}
                  </div>
                  <div className="absolute right-4 top-4 bg-amber-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-white">
                    {copy.offer}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
                    {trek.days || 0} {translateKnownTerm('Days', language) || 'Days'}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-ink">{trek.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {trimText(
                      trek.overview || trek.description || 'Summary will appear after this trek is updated.',
                      110,
                    )}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-4 text-sm text-slate-600">
                    <span>{translateKnownTerm(trek.difficulty || 'Not set', language)}</span>
                    <span>From USD {Number(trek.price || 0)}</span>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <Link
                      to={`/treks/${trek.id || trek._id || 1}`}
                      className="travel-link"
                    >
                      {copy.more}
                    </Link>
                    <Link
                      to={`/treks/${trek.id || trek._id || 1}#booking-panel`}
                      className="travel-link"
                    >
                      {copy.now}
                    </Link>
                  </div>
                </div>
              </article>
              ))
            ) : (
              <div className="travel-card p-6 text-sm text-slate-600">
                No trek records are available yet.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="section-eyebrow">{copy.pride}</p>
              <h2 className="section-title">{copy.prideTitle}</h2>
              <p className="section-copy">
                {copy.prideBody}
              </p>

              <ul className="travel-checklist mt-6 space-y-3">
                {catalogHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a
                href="mailto:info@everestencounter.com?subject=Custom%20Adventure%20Request"
                className="travel-button mt-8"
              >
                {copy.custom}
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {liveContentCards.length > 0 ? (
                liveContentCards.map((item) => (
                  <article key={item.id} className="travel-card">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="h-56 w-full object-cover" />
                    ) : (
                      <div className="h-56 w-full bg-[linear-gradient(135deg,#0f172a,#334155)]" />
                    )}
                    <div className="p-6">
                      <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {trimText(item.body, 120)}
                      </p>
                      <Link to={item.href} className="travel-link mt-5">
                        {copy.more}
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <div className="travel-card p-6 text-sm text-slate-600 md:col-span-3">
                  No live trek content is available for this section yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-eyebrow">{copy.galleryEyebrow}</p>
              <h2 className="section-title">{copy.galleryTitle}</h2>
              <p className="section-copy">
                {copy.galleryBody}
              </p>
            </div>

            <Link to="/gallery" className="travel-link">
              {copy.galleryView}
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featuredGallery.length > 0 ? (
              featuredGallery.map((item, index) => (
                <article
                  key={item._id || item.title}
                  className={`relative overflow-hidden border-[5px] border-white shadow-float ${
                    index === 0 ? 'md:row-span-2 xl:col-span-2 xl:row-span-2' : ''
                  }`}
                >
                  <img
                    src={resolveImage(item.image)}
                    alt={item.title}
                    className={`w-full object-cover ${
                      index === 0 ? 'h-[520px]' : 'h-[250px]'
                    }`}
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
                    {translateKnownTerm(item.category, language)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl">{item.title}</h3>
                </div>
              </article>
              ))
            ) : (
              <div className="col-span-full border-[5px] border-white bg-white p-6 text-sm text-slate-600 shadow-float">
                No gallery items are available yet.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="travel-panel p-8">
              <p className="section-eyebrow">{copy.guests}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.guestTitle}</h2>
              <div className="mt-6 border-t border-stone-200 pt-6">
                <p className="font-display text-5xl text-ink">{averageRating.toFixed(1)}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
                  {copy.avg}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {copy.guestBody}
                </p>
                <p className="mt-4 text-sm font-semibold text-slate-700">
                  {reviews.length} {copy.reviewWord}
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {reviewCards.length > 0 ? (
                reviewCards.map((review, index) => (
                  <article key={review.id || review._id || index} className="travel-card p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                      {Number(review.rating || 0).toFixed(1)} / 5
                    </p>
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {trimText(review.comment || 'No comment provided.', 150)}
                    </p>
                    <div className="mt-6 border-t border-stone-200 pt-4">
                      <p className="font-display text-2xl text-ink">
                        {review.user?.name || review.user || 'Traveler'}
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {copy.guestLabel}
                      </p>
                    </div>
                  </article>
                ))
              ) : (
                <div className="travel-card p-6 text-sm text-slate-600">
                  No traveler reviews have been submitted yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden border-[6px] border-white shadow-float">
              {featuredGallery[0]?.image ? (
                <img
                  src={resolveImage(featuredGallery[0].image)}
                  alt="Everest Encounter"
                  className="h-full min-h-[420px] w-full object-cover"
                />
              ) : (
                <div className="min-h-[420px] w-full bg-[linear-gradient(135deg,#0f172a,#475569)]" />
              )}
            </div>

            <div className="travel-panel p-8 md:p-10">
              <p className="section-eyebrow">{copy.aboutEyebrow}</p>
              <h2 className="section-title">{copy.aboutTitle}</h2>
              <p className="section-copy">
                {copy.aboutBody}
              </p>

              <ul className="travel-checklist mt-6 space-y-3">
                {liveCatalogPoints.length > 0 ? (
                  liveCatalogPoints.map((item) => <li key={item.id}>{item.label}</li>)
                ) : (
                  <li>No live trek highlights are available yet.</li>
                )}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/guide" className="travel-button">
                  {copy.aboutPrimary}
                </Link>
                <Link to="/treks" className="travel-link">
                  {copy.aboutSecondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-shell">
          <div className="relative overflow-hidden border border-stone-200">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80"
              alt="Plan your Himalayan trek"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />

            <div className="relative grid gap-8 px-6 py-16 text-white md:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-200">
                  {copy.ctaEyebrow}
                </p>
                <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                  {copy.ctaTitle}
                </h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80 md:text-base">
                  {copy.ctaBody}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/treks" className="travel-button">
                  {copy.ctaPrimary}
                </Link>
                <Link to="/request-trip" className="travel-button-outline">
                  {copy.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
