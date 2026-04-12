import { useCallback, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useGetTreksQuery, useGetRegionsQuery } from '../api/trekApi.js'
import Loader from '../components/Loader.jsx'
import { useCurrency } from '../contexts/CurrencyContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { translateKnownTerm } from '../utils/localize.js'

const difficultyOptions = ['Easy', 'Moderate', 'Challenging', 'Extreme']
const seasonOptions = ['Spring', 'Summer', 'Autumn', 'Winter']
const durationOptions = ['Short (1-7)', 'Medium (8-14)', 'Long (15+)']

const copyByLanguage = {
  en: {
    heroEyebrow: 'Trek Packages',
    heroTitle: 'Explore Nepal trekking packages by region and duration',
    heroBody:
      'Browse classic travel-company style packages with clear durations, route information, trip facts, and direct access to booking or inquiry.',
    finderEyebrow: 'Package finder',
    finderTitle: 'Filter treks the classic way',
    finderBody:
      'Search by destination, difficulty, season, or budget, then review packages grouped by duration for easier planning.',
    loading: 'Loading packages...',
    loadError: 'Unable to load trek packages right now.',
    empty: 'No treks match the selected filters.',
    searchPlaceholder: 'Search treks',
    allDurations: 'All Durations',
    packagesLabel: 'packages',
    altitude: 'Altitude',
    season: 'Season',
    priceBand: 'Price Band',
    budget: 'Budget',
    comfort: 'Comfort',
    premium: 'Premium',
    sectionMeta: {
      'Short (1-7)': {
        title: 'Short Escapes',
        body: 'Compact departures for guests with limited time and shorter walking days.',
      },
      'Medium (8-14)': {
        title: 'Signature Journeys',
        body: 'Balanced trekking holidays with scenic routes, cultural stops, and the classic Nepal travel experience.',
      },
      'Long (15+)': {
        title: 'Grand Expeditions',
        body: 'Longer mountain journeys with remote trails, extra acclimatization, and immersive route progression.',
      },
    },
  },
  hi: {
    heroEyebrow: 'ट्रेक पैकेज',
    heroTitle: 'क्षेत्र और अवधि के अनुसार नेपाल ट्रेकिंग पैकेज देखें',
    heroBody: 'स्पष्ट अवधि, मार्ग जानकारी और सीधी बुकिंग पहुँच वाले क्लासिक पैकेज देखें।',
    finderEyebrow: 'पैकेज खोज',
    finderTitle: 'क्लासिक तरीके से ट्रेक फ़िल्टर करें',
    finderBody: 'गंतव्य, कठिनाई, मौसम या बजट के आधार पर खोजें और अवधि के अनुसार पैकेज देखें।',
    loading: 'पैकेज लोड हो रहे हैं...',
    loadError: 'इस समय ट्रेक पैकेज लोड नहीं हो सके।',
    empty: 'चयनित फ़िल्टर के अनुसार कोई ट्रेक नहीं मिला।',
    searchPlaceholder: 'ट्रेक खोजें',
    allDurations: 'सभी अवधियाँ',
    packagesLabel: 'पैकेज',
    altitude: 'ऊँचाई',
    season: 'मौसम',
    priceBand: 'मूल्य श्रेणी',
    budget: 'बजट',
    comfort: 'कम्फर्ट',
    premium: 'प्रीमियम',
    sectionMeta: {
      'Short (1-7)': { title: 'छोटी छुट्टियाँ', body: 'कम समय वाले यात्रियों के लिए छोटे कार्यक्रम।' },
      'Medium (8-14)': { title: 'विशेष यात्राएँ', body: 'संतुलित ट्रेकिंग, सुंदर मार्ग और सांस्कृतिक पड़ाव।' },
      'Long (15+)': { title: 'भव्य अभियान', body: 'दूरस्थ मार्गों और अतिरिक्त अनुकूलन के साथ लंबी पर्वतीय यात्राएँ।' },
    },
  },
  ne: {
    heroEyebrow: 'ट्रेक प्याकेज',
    heroTitle: 'क्षेत्र र अवधिअनुसार नेपाल ट्रेकिङ प्याकेज हेर्नुहोस्',
    heroBody: 'स्पष्ट अवधि, मार्ग जानकारी र सिधा बुकिङ पहुँच भएका क्लासिक प्याकेजहरू हेर्नुहोस्।',
    finderEyebrow: 'प्याकेज खोजकर्ता',
    finderTitle: 'क्लासिक तरिकाले ट्रेक फिल्टर गर्नुहोस्',
    finderBody: 'गन्तव्य, कठिनाइ, मौसम वा बजेटअनुसार खोज्नुहोस् र अवधिअनुसार प्याकेज तुलना गर्नुहोस्।',
    loading: 'प्याकेज लोड हुँदैछन्...',
    loadError: 'अहिले ट्रेक प्याकेज लोड गर्न सकिएन।',
    empty: 'छानिएका फिल्टर अनुसार कुनै ट्रेक भेटिएन।',
    searchPlaceholder: 'ट्रेक खोज्नुहोस्',
    allDurations: 'सबै अवधि',
    packagesLabel: 'प्याकेज',
    altitude: 'उचाइ',
    season: 'मौसम',
    priceBand: 'मूल्य श्रेणी',
    budget: 'बजेट',
    comfort: 'कम्पोर्ट',
    premium: 'प्रिमियम',
    sectionMeta: {
      'Short (1-7)': { title: 'छोटो बिदा', body: 'कम समय भएका पाहुनाका लागि छोटा कार्यक्रम।' },
      'Medium (8-14)': { title: 'विशेष यात्रा', body: 'रमणीय मार्ग र सांस्कृतिक विश्रामसहितका सन्तुलित कार्यक्रम।' },
      'Long (15+)': { title: 'भव्य अभियान', body: 'दुर्गम पदमार्ग र अतिरिक्त अनुकूलनसहित लामो हिमाली यात्रा।' },
    },
  },
  ja: {
    heroEyebrow: 'トレックパッケージ',
    heroTitle: '地域と日程でネパールのトレッキング商品を探す',
    heroBody: '日数、ルート情報、予約導線が明確な旅行会社らしい商品一覧です。',
    finderEyebrow: 'パッケージ検索',
    finderTitle: '定番スタイルでトレックを絞り込む',
    finderBody: '目的地、難易度、季節、予算で検索し、日程ごとに比較できます。',
    loading: 'パッケージを読み込み中...',
    loadError: '現在トレックパッケージを読み込めません。',
    empty: '選択した条件に合うトレックがありません。',
    searchPlaceholder: 'トレックを検索',
    allDurations: 'すべての日程',
    packagesLabel: '件の行程',
    altitude: '標高',
    season: '季節',
    priceBand: '価格帯',
    budget: '予算重視',
    comfort: '快適',
    premium: 'プレミアム',
    sectionMeta: {
      'Short (1-7)': { title: '短期エスケープ', body: '限られた日程でも参加しやすい短めの歩行日程です。' },
      'Medium (8-14)': { title: '定番ジャーニー', body: '景観ルートと文化体験を含む王道コースです。' },
      'Long (15+)': { title: '本格遠征', body: '遠隔ルートと十分な高度順応を含む長期の山旅です。' },
    },
  },
  zh: {
    heroEyebrow: '徒步行程',
    heroTitle: '按地区与时长探索尼泊尔徒步行程',
    heroBody: '浏览带有明确天数、路线信息和预订入口的经典旅行公司风格行程。',
    finderEyebrow: '行程搜索',
    finderTitle: '用经典方式筛选徒步',
    finderBody: '按目的地、难度、季节或预算搜索，再按时长分组比较行程。',
    loading: '行程加载中...',
    loadError: '当前无法加载徒步行程。',
    empty: '没有符合筛选条件的徒步项目。',
    searchPlaceholder: '搜索徒步',
    allDurations: '全部时长',
    packagesLabel: '个行程',
    altitude: '海拔',
    season: '季节',
    priceBand: '价格区间',
    budget: '经济型',
    comfort: '舒适型',
    premium: '高端型',
    sectionMeta: {
      'Short (1-7)': { title: '短途假期', body: '适合时间有限、步行天数较短的旅客。' },
      'Medium (8-14)': { title: '经典旅程', body: '兼顾风景路线、文化停留与舒适节奏的经典徒步。' },
      'Long (15+)': { title: '大型探险', body: '包含偏远路线和更多适应时间的长线山地旅程。' },
    },
  },
}

const matchDuration = (days) => {
  if (Number(days || 0) <= 7) return 'Short (1-7)'
  if (Number(days || 0) <= 14) return 'Medium (8-14)'
  return 'Long (15+)'
}

function TrekList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { format } = useCurrency()
  const { language, t } = useLanguage()
  const copy = copyByLanguage[language] || copyByLanguage.en
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    region: searchParams.get('region') || 'all',
    difficulty: searchParams.get('difficulty') || 'all',
    price: searchParams.get('price') || 'all',
    season: searchParams.get('season') || 'all',
    duration: searchParams.get('duration') || 'all',
  })

  const params = useMemo(() => {
    const payload = {}
    if (filters.search) payload.search = filters.search
    if (filters.region !== 'all') payload.region = filters.region
    if (filters.difficulty !== 'all') payload.difficulty = filters.difficulty
    if (filters.price !== 'all') {
      if (filters.price === 'budget') payload.priceMax = 1200
      if (filters.price === 'comfort') {
        payload.priceMin = 1200
        payload.priceMax = 2200
      }
      if (filters.price === 'premium') payload.priceMin = 2200
    }
    if (filters.season !== 'all') payload.bestSeason = filters.season
    if (filters.duration !== 'all') {
      if (filters.duration === 'Short (1-7)') payload.maxDays = 7
      if (filters.duration === 'Medium (8-14)') {
        payload.minDays = 8
        payload.maxDays = 14
      }
      if (filters.duration === 'Long (15+)') payload.minDays = 15
    }
    return payload
  }, [filters])

  const { data, isLoading, error } = useGetTreksQuery(params)
  const { data: regionsData } = useGetRegionsQuery()
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const resolveImage = useCallback(
    (src) => (src?.startsWith('/uploads') ? `${apiBase}${src}` : src),
    [apiBase],
  )

  const rawTreks = data?.items ?? data?.data?.items ?? data?.data ?? data
  const rawRegions =
    regionsData?.items ??
    regionsData?.data?.items ??
    regionsData?.data ??
    regionsData
  const treks = useMemo(() => (Array.isArray(rawTreks) ? rawTreks : []), [rawTreks])
  const regions = useMemo(() => (Array.isArray(rawRegions) ? rawRegions : []), [rawRegions])

  const syncSearchParams = (nextFilters) => {
    const nextParams = new URLSearchParams()
    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value && value !== 'all') nextParams.set(key, value)
    })
    setSearchParams(nextParams)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    syncSearchParams(filters)
  }

  const handleDurationPick = (value) => {
    const nextFilters = { ...filters, duration: value }
    setFilters(nextFilters)
    syncSearchParams(nextFilters)
  }

  const durationSections = useMemo(() => {
    return durationOptions
      .map((key) => ({
        key,
        title: copy.sectionMeta[key].title,
        body: copy.sectionMeta[key].body,
        items: treks.filter((trek) => matchDuration(trek.days) === key),
      }))
      .filter((section) => section.items.length > 0)
  }, [copy, treks])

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
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight md:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">
            {copy.heroBody}
          </p>
        </div>
      </section>

      <section className="relative -mt-10 pb-16">
        <div className="container-shell">
          <div className="travel-panel p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-eyebrow">{copy.finderEyebrow}</p>
                <h2 className="mt-3 font-display text-3xl text-ink">{copy.finderTitle}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{copy.finderBody}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const resetFilters = {
                    search: '',
                    region: 'all',
                    difficulty: 'all',
                    price: 'all',
                    season: 'all',
                    duration: 'all',
                  }
                  setFilters(resetFilters)
                  syncSearchParams(resetFilters)
                }}
                className="border border-stone-300 px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:border-alpine hover:text-alpine"
              >
                {t('common.resetFilters')}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
              <input
                value={filters.search}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, search: event.target.value }))
                }
                placeholder={copy.searchPlaceholder}
                className="travel-input xl:col-span-2"
              />
              <select
                value={filters.region}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, region: event.target.value }))
                }
                className="travel-select"
              >
                <option value="all">{t('common.allRegions')}</option>
                {regions.map((item) => (
                  <option key={item.id || item._id || item.name} value={item.name || item.slug}>
                    {translateKnownTerm(item.name || item.slug, language)}
                  </option>
                ))}
              </select>
              <select
                value={filters.difficulty}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, difficulty: event.target.value }))
                }
                className="travel-select"
              >
                <option value="all">{t('common.difficulty')}</option>
                {difficultyOptions.map((level) => (
                  <option key={level} value={level}>
                    {translateKnownTerm(level, language)}
                  </option>
                ))}
              </select>
              <select
                value={filters.season}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, season: event.target.value }))
                }
                className="travel-select"
              >
                <option value="all">{t('common.bestSeason')}</option>
                {seasonOptions.map((season) => (
                  <option key={season} value={season}>
                    {translateKnownTerm(season, language)}
                  </option>
                ))}
              </select>
              <select
                value={filters.price}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, price: event.target.value }))
                }
                className="travel-select"
              >
                <option value="all">{copy.priceBand}</option>
                <option value="budget">{copy.budget}</option>
                <option value="comfort">{copy.comfort}</option>
                <option value="premium">{copy.premium}</option>
              </select>

              <div className="xl:col-span-6">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleDurationPick('all')}
                    className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                      filters.duration === 'all'
                        ? 'border-alpine bg-alpine text-white'
                        : 'border-stone-300 text-slate-700 hover:border-alpine hover:text-alpine'
                    }`}
                  >
                    {copy.allDurations}
                  </button>
                  {durationOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleDurationPick(option)}
                      className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                        filters.duration === option
                          ? 'border-alpine bg-alpine text-white'
                          : 'border-stone-300 text-slate-700 hover:border-alpine hover:text-alpine'
                      }`}
                    >
                      {translateKnownTerm(option, language)}
                    </button>
                  ))}
                  <button type="submit" className="travel-button ml-auto">
                    {t('common.applyFilters')}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {isLoading ? (
            <Loader label={copy.loading} />
          ) : error ? (
            <div className="mt-8 border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
              {copy.loadError}
            </div>
          ) : durationSections.length === 0 ? (
            <div className="mt-10 border border-stone-200 bg-white p-8 text-sm text-slate-600">
              {copy.empty}
            </div>
          ) : (
            <div className="space-y-14 pt-12">
              {durationSections.map((section) => (
                <section key={section.key}>
                  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="section-eyebrow">{translateKnownTerm(section.key, language)}</p>
                      <h2 className="section-title">{section.title}</h2>
                      <p className="section-copy">{section.body}</p>
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {section.items.length} {copy.packagesLabel}
                    </p>
                  </div>

                  <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {section.items.map((trek) => (
                      <article key={trek.id || trek._id} className="travel-card flex flex-col">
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
                          <div className="absolute bottom-4 left-4 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-alpine">
                            {translateKnownTerm(trek.region?.name || trek.region || 'Region not set', language)}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex flex-wrap gap-2">
                            <span className="travel-badge">{trek.days || 12} {t('common.days')}</span>
                            <span className="travel-badge">
                              {translateKnownTerm(trek.difficulty || 'Moderate', language)}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-2xl text-ink">{trek.name}</h3>
                          <p className="mt-3 text-sm leading-7 text-slate-600">
                            {trek.overview || trek.description || 'Summary not added yet.'}
                          </p>

                          <div className="mt-5 grid grid-cols-2 gap-4 border-y border-stone-200 py-4 text-sm text-slate-600">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                                {copy.altitude}
                              </p>
                              <p className="mt-2">
                                {trek.altitude ? `${trek.altitude} m` : 'Not set'}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                                {copy.season}
                              </p>
                              <p className="mt-2">
                                {trek.bestSeason
                                  ? translateKnownTerm(trek.bestSeason, language)
                                  : 'Not set'}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between text-sm font-semibold text-slate-700">
                            <span>{format(trek.price || 0)}</span>
                            <span>{trek.location ? translateKnownTerm(trek.location, language) : 'Not set'}</span>
                          </div>

                          <div className="mt-6 flex flex-wrap gap-4">
                            <Link
                              to={`/treks/${trek.id || trek._id || 1}`}
                              className="travel-link"
                            >
                              {t('common.readMore')}
                            </Link>
                            <Link
                              to={`/treks/${trek.id || trek._id || 1}#booking-panel`}
                              className="travel-link"
                            >
                              {t('common.bookNow')}
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default TrekList
