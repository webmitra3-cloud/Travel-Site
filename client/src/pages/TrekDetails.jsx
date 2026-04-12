import { useCallback, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  useGetTreksQuery,
  useGetTrekByIdQuery,
  useGetTrekAvailabilityQuery,
  useSubmitInquiryMutation,
} from '../api/trekApi.js'
import { useCreateBookingMutation } from '../api/bookingApi.js'
import { useGetReviewsQuery } from '../api/reviewApi.js'
import Loader from '../components/Loader.jsx'
import { useCurrency } from '../contexts/CurrencyContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { translateKnownTerm } from '../utils/localize.js'

const copyByLanguage = {
  en: { load:'Loading trek details...', fail:'Trek details are unavailable right now.', ov1:'Trip overview', ov2:'Route summary and journey highlights', it1:'Detailed itinerary', it2:'Program at a glance', vis1:'Journey visuals', vis2:'Route map', pro1:'Trip profile', pro2:'Elevation chart', fe1:'Trip features', fe2:'Included and excluded', inc:'Included', exc:'Excluded', pr1:'Preparation', pr2:'Accommodation, equipment, and trip advice', acc:'Accommodation', season:'Best season', q1:'Questions', q2:'Frequently asked questions', r1:'Guest feedback', r2:'Traveler reviews', login:'Login to submit a review', b1:'Book this trek', b2:'Tell us your preferred start date and group size.', name:'Contact name', phone:'Contact phone', start:'Preferred start date', group:'Group size', total:'Estimated total', book:'Request Booking', booked:'Booking request sent.', sign:'Please sign in before sending a booking request.', signBtn:'Sign in to book', a1:'Availability', a2:'Preferred departure dates', a3:'Contact us for the latest open dates.', date:'Preferred date', notes:'Notes', notesPh:'Group size, date flexibility, or other requests', send:'Send Inquiry', sent:'Request sent. Our team will confirm availability.', adv1:'Need advice?', adv2:'Talk to our team', adv3:'Ask about season choice, route difficulty, or private departures.', advBtn:'Raise a Query', rel1:'You may also like', rel2:'Related treks', rel3:'Similar packages for guests comparing routes before departure.', view:'View all packages', more:'Read more', now:'Book now', days:'Days', from:'From' },
  hi: { load:'ट्रेक विवरण लोड हो रहा है...', fail:'इस समय ट्रेक विवरण उपलब्ध नहीं है।', ov1:'यात्रा अवलोकन', ov2:'मार्ग सार और मुख्य आकर्षण', it1:'विस्तृत यात्रा कार्यक्रम', it2:'एक नज़र में कार्यक्रम', vis1:'यात्रा दृश्य', vis2:'रूट मैप', pro1:'यात्रा प्रोफाइल', pro2:'ऊँचाई चार्ट', fe1:'यात्रा विशेषताएँ', fe2:'शामिल और शामिल नहीं', inc:'शामिल', exc:'शामिल नहीं', pr1:'तैयारी', pr2:'ठहराव, उपकरण और यात्रा सलाह', acc:'आवास', season:'उत्तम मौसम', q1:'प्रश्न', q2:'अक्सर पूछे जाने वाले प्रश्न', r1:'यात्री प्रतिक्रिया', r2:'यात्री समीक्षाएँ', login:'समीक्षा भेजने के लिए लॉगिन करें', b1:'यह ट्रेक बुक करें', b2:'अपनी पसंदीदा शुरुआत तिथि और समूह आकार बताएँ।', name:'संपर्क नाम', phone:'संपर्क फ़ोन', start:'पसंदीदा शुरुआत तिथि', group:'समूह आकार', total:'अनुमानित कुल', book:'बुकिंग अनुरोध भेजें', booked:'बुकिंग अनुरोध भेज दिया गया है।', sign:'बुकिंग अनुरोध भेजने से पहले कृपया साइन इन करें।', signBtn:'बुकिंग के लिए साइन इन करें', a1:'उपलब्धता', a2:'पसंदीदा प्रस्थान तिथियाँ', a3:'नवीनतम खुली तिथियों के लिए हमसे संपर्क करें।', date:'पसंदीदा तिथि', notes:'नोट्स', notesPh:'समूह आकार, तारीख लचीलापन या अन्य अनुरोध', send:'पूछताछ भेजें', sent:'अनुरोध भेज दिया गया है।', adv1:'सलाह चाहिए?', adv2:'हमारी टीम से बात करें', adv3:'मौसम, कठिनाई या निजी प्रस्थान के बारे में पूछें।', advBtn:'पूछताछ करें', rel1:'आपको यह भी पसंद आ सकता है', rel2:'संबंधित ट्रेक', rel3:'मार्ग की तुलना करने वाले यात्रियों के लिए समान पैकेज।', view:'सभी पैकेज देखें', more:'और पढ़ें', now:'अभी बुक करें', days:'दिन', from:'से' },
  ne: { load:'ट्रेक विवरण लोड हुँदैछ...', fail:'अहिले ट्रेक विवरण उपलब्ध छैन।', ov1:'यात्रा अवलोकन', ov2:'मार्ग सार र मुख्य आकर्षण', it1:'विस्तृत यात्रा तालिका', it2:'एक नजरमा कार्यक्रम', vis1:'यात्रा दृश्य', vis2:'मार्ग नक्सा', pro1:'यात्रा प्रोफाइल', pro2:'उचाइ चार्ट', fe1:'यात्रा विशेषता', fe2:'समावेश र असमावेश', inc:'समावेश', exc:'असमावेश', pr1:'तयारी', pr2:'बसोबास, उपकरण र यात्रा सुझाव', acc:'आवास', season:'उत्तम मौसम', q1:'प्रश्न', q2:'बारम्बार सोधिने प्रश्न', r1:'पाहुना प्रतिक्रिया', r2:'यात्री समीक्षा', login:'समीक्षा दिन लगइन गर्नुहोस्', b1:'यो ट्रेक बुक गर्नुहोस्', b2:'रोजिएको सुरु मिति र समूह आकार बताउनुहोस्।', name:'सम्पर्क नाम', phone:'सम्पर्क फोन', start:'रोजिएको सुरु मिति', group:'समूह आकार', total:'अनुमानित जम्मा', book:'बुकिङ अनुरोध पठाउनुहोस्', booked:'बुकिङ अनुरोध पठाइएको छ।', sign:'बुकिङ अनुरोध पठाउनुअघि कृपया लगइन गर्नुहोस्।', signBtn:'बुकिङका लागि लगइन गर्नुहोस्', a1:'उपलब्धता', a2:'रोजिएका प्रस्थान मितिहरू', a3:'पछिल्ला खुला मितिका लागि सम्पर्क गर्नुहोस्।', date:'रोजिएको मिति', notes:'नोट्स', notesPh:'समूह आकार, मिति लचकता वा अन्य अनुरोध', send:'सोधपुछ पठाउनुहोस्', sent:'अनुरोध पठाइयो।', adv1:'सल्लाह चाहियो?', adv2:'हाम्रो टोलीसँग कुरा गर्नुहोस्', adv3:'मौसम, कठिनाइ वा निजी प्रस्थानबारे सोध्नुहोस्।', advBtn:'सोधपुछ गर्नुहोस्', rel1:'तपाईंलाई यो पनि मन पर्न सक्छ', rel2:'सम्बन्धित ट्रेक', rel3:'मार्ग तुलना गर्ने पाहुनाका लागि मिल्दोजुल्दा प्याकेजहरू।', view:'सबै प्याकेज हेर्नुहोस्', more:'थप पढ्नुहोस्', now:'अहिले बुक गर्नुहोस्', days:'दिन', from:'देखि' },
  ja: { load:'トレック詳細を読み込み中...', fail:'現在トレック詳細を表示できません。', ov1:'旅程概要', ov2:'ルート概要と見どころ', it1:'詳細日程', it2:'プログラム一覧', vis1:'旅のビジュアル', vis2:'ルートマップ', pro1:'旅のプロフィール', pro2:'標高チャート', fe1:'旅の内容', fe2:'含まれるもの / 含まれないもの', inc:'含まれるもの', exc:'含まれないもの', pr1:'準備', pr2:'宿泊、装備、旅のアドバイス', acc:'宿泊', season:'最適シーズン', q1:'質問', q2:'よくある質問', r1:'お客様の声', r2:'旅行者レビュー', login:'レビュー投稿にはログインしてください', b1:'このトレックを予約', b2:'希望開始日と人数をお知らせください。', name:'連絡先氏名', phone:'連絡先電話番号', start:'希望開始日', group:'人数', total:'概算合計', book:'予約依頼を送信', booked:'予約依頼が送信されました。', sign:'予約依頼の送信前にログインしてください。', signBtn:'ログインして予約', a1:'空き状況', a2:'希望出発日', a3:'最新の空き状況についてはお問い合わせください。', date:'希望日', notes:'メモ', notesPh:'人数、日程の柔軟性、その他のご要望', send:'問い合わせを送信', sent:'依頼を送信しました。', adv1:'相談したいですか？', adv2:'私たちのチームに相談', adv3:'季節、難易度、プライベート出発についてご相談ください。', advBtn:'問い合わせる', rel1:'こちらもおすすめ', rel2:'関連トレック', rel3:'出発前に比較したい旅行者向けの近い商品です。', view:'すべてのパッケージを見る', more:'詳しく見る', now:'今すぐ予約', days:'日', from:'から' },
  zh: { load:'徒步详情加载中...', fail:'当前无法显示徒步详情。', ov1:'行程概览', ov2:'路线摘要与亮点', it1:'详细行程', it2:'项目一览', vis1:'旅程图示', vis2:'路线地图', pro1:'行程概况', pro2:'海拔图', fe1:'行程内容', fe2:'包含与不包含', inc:'包含', exc:'不包含', pr1:'准备事项', pr2:'住宿、装备与出行建议', acc:'住宿', season:'最佳季节', q1:'问题', q2:'常见问题', r1:'旅客反馈', r2:'旅客评价', login:'登录后可提交评价', b1:'预订此徒步', b2:'告诉我们您希望的出发日期和人数。', name:'联系人姓名', phone:'联系人电话', start:'希望出发日', group:'人数', total:'预估总价', book:'提交预订申请', booked:'预订申请已发送。', sign:'发送预订申请前请先登录。', signBtn:'登录后预订', a1:'可用日期', a2:'希望出发日期', a3:'请联系我们获取最新可出发日期。', date:'希望日期', notes:'备注', notesPh:'人数、日期灵活度或其他要求', send:'发送咨询', sent:'申请已发送。', adv1:'需要建议？', adv2:'与我们的团队沟通', adv3:'可咨询季节、难度或私人出发。', advBtn:'提交咨询', rel1:'您可能也喜欢', rel2:'相关徒步', rel3:'适合出发前比较路线的相似项目。', view:'查看全部行程', more:'查看详情', now:'立即预订', days:'天', from:'起' },
}

const trimText = (text, limit = 150) => {
  if (!text) return ''
  return text.length > limit ? `${text.slice(0, limit).trim()}...` : text
}

function TrekDetails() {
  const { id } = useParams()
  const { isAuthenticated } = useSelector((state) => state.auth)
  const { format } = useCurrency()
  const { language } = useLanguage()
  const copy = copyByLanguage[language] || copyByLanguage.en
  const { data: trekData, isLoading, error } = useGetTrekByIdQuery(id)
  const { data: allTreksData } = useGetTreksQuery()
  const { data: availabilityData } = useGetTrekAvailabilityQuery(id)
  const { data: reviewsData } = useGetReviewsQuery({ trekId: id })
  const [submitInquiry, { isLoading: inquiryLoading, isSuccess: inquirySuccess }] = useSubmitInquiryMutation()
  const [createBooking, { isLoading: bookingLoading, isSuccess: bookingSuccess }] = useCreateBookingMutation()
  const [startDate, setStartDate] = useState('')
  const [groupSize, setGroupSize] = useState(1)
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredNotes, setPreferredNotes] = useState('')
  const [confirmation, setConfirmation] = useState(null)
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const resolveImage = useCallback(
    (src) => (src?.startsWith('/uploads') ? `${apiBase}${src}` : src),
    [apiBase],
  )

  const trek = trekData?.data || trekData || null
  const rawAllTreks = allTreksData?.items ?? allTreksData?.data?.items ?? allTreksData?.data ?? allTreksData
  const allTreks = useMemo(() => (Array.isArray(rawAllTreks) ? rawAllTreks : []), [rawAllTreks])
  const reviews = useMemo(() => {
    const reviewsRaw = reviewsData?.data ?? reviewsData ?? []
    return Array.isArray(reviewsRaw) ? reviewsRaw : []
  }, [reviewsData])
  const availability = availabilityData?.availability || []

  const itinerary = Array.isArray(trek?.itinerary) ? trek.itinerary.filter((item) => item?.title || item?.description) : []
  const included = Array.isArray(trek?.included) ? trek.included.filter(Boolean) : []
  const excluded = Array.isArray(trek?.excluded) ? trek.excluded.filter(Boolean) : []
  const equipment = Array.isArray(trek?.equipment) ? trek.equipment.filter(Boolean) : []
  const highlights = Array.isArray(trek?.highlights) ? trek.highlights.filter(Boolean) : []
  const faqs = Array.isArray(trek?.faqs) ? trek.faqs.filter((item) => item?.question || item?.answer) : []
  const totalCost = useMemo(() => Number(trek?.price || 0) * Number(groupSize || 1), [trek?.price, groupSize])
  const relatedTreks = useMemo(() => allTreks.filter((item) => String(item.id || item._id) !== String(id)).slice(0, 3), [allTreks, id])

  const handleBooking = async (event) => {
    event.preventDefault()
    if (!startDate || !contactName || !contactPhone) return
    try {
      const response = await createBooking({ trekId: id, startDate, groupSize, contactName, contactPhone }).unwrap()
      setConfirmation(response)
    } catch (submissionError) {
      console.error(submissionError)
    }
  }

  const handlePreferredDate = async (event) => {
    event.preventDefault()
    if (!preferredDate) return
    try {
      await submitInquiry({ language, subject: `Preferred date request: ${trek.name}`, message: `Preferred date: ${preferredDate}. Notes: ${preferredNotes}` }).unwrap()
      setPreferredDate('')
      setPreferredNotes('')
    } catch (submissionError) {
      console.error(submissionError)
    }
  }

  if (isLoading) return <Loader label={copy.load} />
  if (error) return <div className="bg-glacier py-16"><div className="container-shell border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">{copy.fail}</div></div>
  if (!trek) return <div className="bg-glacier py-16"><div className="container-shell border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">{copy.fail}</div></div>

  return (
    <div className="bg-glacier">
      <section className="relative overflow-hidden">
        {trek.image ? (
          <img src={resolveImage(trek.image)} alt={trek.name} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#0f172a,#334155)]" />
        )}
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-transparent" />
        <div className="container-shell relative py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-200">{translateKnownTerm(trek.region?.name || trek.region || 'Region not set', language)}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight md:text-6xl">{trek.name}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">{trek.overview || trek.description || 'Trek details will appear here after content is added.'}</p>
        </div>
      </section>

      <section className="pb-16 pt-10">
        <div className="container-shell grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-8">
            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.ov1}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.ov2}</h2>
              <p className="mt-4 text-sm leading-8 text-slate-600">{trek.description || trek.overview || 'No overview has been saved for this trek yet.'}</p>
              {highlights.length > 0 ? (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {highlights.map((item) => <div key={item} className="border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-slate-700">{item}</div>)}
                </div>
              ) : (
                <p className="mt-6 text-sm text-slate-500">No trek highlights have been saved yet.</p>
              )}
            </section>

            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.it1}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.it2}</h2>
              {itinerary.length > 0 ? (
                <div className="mt-8 space-y-5">
                  {itinerary.map((day) => <div key={`${day.day}-${day.title}`} className="border border-stone-200 p-5"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">{copy.days} {day.day}</p><h3 className="mt-2 font-display text-2xl text-ink">{day.title || `Day ${day.day}`}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{day.description || 'No day description added yet.'}</p></div>)}
                </div>
              ) : (
                <p className="mt-8 text-sm text-slate-500">No itinerary has been saved for this trek yet.</p>
              )}
            </section>

            <section className="grid gap-6 xl:grid-cols-2">
              <div className="travel-panel p-8">
                <p className="section-eyebrow">{copy.vis1}</p>
                <h2 className="mt-3 font-display text-3xl text-ink">{copy.vis2}</h2>
                {trek.mapImage ? (
                  <img src={resolveImage(trek.mapImage)} alt={copy.vis2} className="mt-5 h-72 w-full object-cover" />
                ) : (
                  <div className="mt-5 flex h-72 items-center justify-center border border-dashed border-stone-300 bg-stone-50 text-sm text-slate-500">No route map uploaded yet.</div>
                )}
              </div>
              <div className="travel-panel p-8">
                <p className="section-eyebrow">{copy.pro1}</p>
                <h2 className="mt-3 font-display text-3xl text-ink">{copy.pro2}</h2>
                {trek.elevationChart ? (
                  <img src={resolveImage(trek.elevationChart)} alt={copy.pro2} className="mt-5 h-72 w-full object-cover" />
                ) : (
                  <div className="mt-5 flex h-72 items-center justify-center border border-dashed border-stone-300 bg-stone-50 text-sm text-slate-500">No elevation chart uploaded yet.</div>
                )}
              </div>
            </section>

            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.fe1}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.fe2}</h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div><h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{copy.inc}</h3>{included.length > 0 ? <ul className="travel-checklist mt-4 space-y-3">{included.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-4 text-sm text-slate-500">No included services have been saved yet.</p>}</div>
                <div><h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{copy.exc}</h3>{excluded.length > 0 ? <ul className="travel-checklist mt-4 space-y-3">{excluded.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-4 text-sm text-slate-500">No excluded services have been saved yet.</p>}</div>
              </div>
            </section>

            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.pr1}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.pr2}</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="border border-stone-200 p-5"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{copy.acc}</p><p className="mt-3 text-sm leading-7 text-slate-600">{trek.accommodation || 'Accommodation details have not been added yet.'}</p></div>
                <div className="border border-stone-200 p-5"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{copy.season}</p><p className="mt-3 text-sm leading-7 text-slate-600">{trek.bestSeason ? translateKnownTerm(trek.bestSeason, language) : 'Best season has not been set yet.'}</p></div>
              </div>
              {equipment.length > 0 ? <ul className="travel-checklist mt-6 space-y-3">{equipment.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-6 text-sm text-slate-500">No equipment guidance has been saved yet.</p>}
            </section>

            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.q1}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.q2}</h2>
              {faqs.length > 0 ? <div className="mt-8 space-y-5">{faqs.map((faq, index) => <div key={faq.question || index} className="border border-stone-200 p-5"><h3 className="font-display text-2xl text-ink">{faq.question || 'Untitled question'}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer || 'No answer added yet.'}</p></div>)}</div> : <p className="mt-8 text-sm text-slate-500">No frequently asked questions have been saved yet.</p>}
            </section>

            <section className="travel-panel p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div><p className="section-eyebrow">{copy.r1}</p><h2 className="mt-3 font-display text-4xl text-ink">{copy.r2}</h2></div>
                <Link to="/login" className="travel-link">{copy.login}</Link>
              </div>
              {reviews.length > 0 ? <div className="mt-8 grid gap-5 md:grid-cols-2">{reviews.slice(0, 4).map((review, index) => <article key={review.id || review._id || index} className="border border-stone-200 p-5"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">{Number(review.rating || 0).toFixed(1)} / 5</p><p className="mt-4 text-sm leading-7 text-slate-600">{trimText(review.comment || 'No comment provided.')}</p><p className="mt-5 font-display text-2xl text-ink">{review.user?.name || review.user || 'Traveler'}</p></article>)}</div> : <p className="mt-8 text-sm text-slate-500">No traveler reviews have been submitted for this trek yet.</p>}
            </section>
          </div>

          <aside className="space-y-6">
            <div id="booking-panel" className="travel-panel p-6 lg:sticky lg:top-6">
              <p className="section-eyebrow">{copy.b1}</p>
              <h2 className="mt-3 font-display text-3xl text-ink">{copy.from} {format(trek.price)}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{copy.b2}</p>
              {isAuthenticated ? (
                <form onSubmit={handleBooking} className="mt-6 space-y-4">
                  <div><label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.name}</label><input type="text" value={contactName} onChange={(event) => setContactName(event.target.value)} className="travel-input mt-2" placeholder={copy.name} /></div>
                  <div><label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.phone}</label><input type="text" value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} className="travel-input mt-2" placeholder="+977 98xxxxxxx" /></div>
                  <div><label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.start}</label><input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="travel-input mt-2" /></div>
                  <div><label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.group}</label><input type="number" min="1" max="20" value={groupSize} onChange={(event) => setGroupSize(Number(event.target.value || 1))} className="travel-input mt-2" /></div>
                  <div className="border border-stone-200 bg-stone-50 px-4 py-4"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.total}</p><p className="mt-3 font-display text-3xl text-ink">{format(totalCost)}</p></div>
                  <button type="submit" className="travel-button w-full" disabled={bookingLoading}>{copy.book}</button>
                  {bookingSuccess && <p className="text-sm text-emerald-700">{copy.booked}</p>}
                  {confirmation?.invoiceUrl && <a href={`${apiBase}${confirmation.invoiceUrl}`} className="travel-link">Download receipt</a>}
                </form>
              ) : (
                <div className="mt-6 space-y-4"><div className="border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-7 text-slate-600">{copy.sign}</div><Link to="/login" className="travel-button w-full">{copy.signBtn}</Link></div>
              )}
            </div>

            <div className="travel-panel p-6">
              <p className="section-eyebrow">{copy.a1}</p>
              <h2 className="mt-3 font-display text-3xl text-ink">{copy.a2}</h2>
              <div className="mt-5 space-y-3">
                {availability.slice(0, 8).map((slot) => <div key={slot.date} className="flex items-center justify-between border border-stone-200 px-4 py-3 text-sm text-slate-600"><span>{slot.date}</span><span className="text-xs font-semibold uppercase tracking-[0.18em] text-alpine">{translateKnownTerm(slot.status, language)} / {slot.remaining} left</span></div>)}
                {availability.length === 0 && <p className="text-sm leading-7 text-slate-600">{copy.a3}</p>}
              </div>
              <form onSubmit={handlePreferredDate} className="mt-6 space-y-4">
                <div><label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.date}</label><input type="date" value={preferredDate} onChange={(event) => setPreferredDate(event.target.value)} className="travel-input mt-2" /></div>
                <div><label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{copy.notes}</label><textarea rows="4" value={preferredNotes} onChange={(event) => setPreferredNotes(event.target.value)} className="travel-input mt-2" placeholder={copy.notesPh} /></div>
                <button type="submit" className="travel-button w-full" disabled={inquiryLoading}>{copy.send}</button>
                {inquirySuccess && <p className="text-sm text-emerald-700">{copy.sent}</p>}
              </form>
            </div>

            <div className="travel-panel p-6">
              <p className="section-eyebrow">{copy.adv1}</p>
              <h2 className="mt-3 font-display text-3xl text-ink">{copy.adv2}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{copy.adv3}</p>
              <Link to="/request-trip" className="travel-button mt-6 w-full">{copy.advBtn}</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div><p className="section-eyebrow">{copy.rel1}</p><h2 className="section-title">{copy.rel2}</h2><p className="section-copy">{copy.rel3}</p></div>
            <Link to="/treks" className="travel-link">{copy.view}</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedTreks.length > 0 ? (
              relatedTreks.map((item) => (
              <article key={item.id || item._id} className="travel-card">
                {item.image ? <img src={resolveImage(item.image)} alt={item.name} className="h-64 w-full object-cover" /> : <div className="h-64 w-full bg-[linear-gradient(135deg,#0f172a,#334155)]" />}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">{translateKnownTerm(item.region?.name || item.region || 'Region not set', language)} / {item.days || 0} {copy.days}</p>
                  <h3 className="mt-3 font-display text-2xl text-ink">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{trimText(item.overview || item.description || 'No summary has been added yet.')}</p>
                  <div className="mt-5 flex flex-wrap gap-4">
                    <Link to={`/treks/${item.id || item._id || 1}`} className="travel-link">{copy.more}</Link>
                    <Link to={`/treks/${item.id || item._id || 1}#booking-panel`} className="travel-link">{copy.now}</Link>
                  </div>
                </div>
              </article>
              ))
            ) : (
              <div className="travel-card p-6 text-sm text-slate-600">No related treks are available yet.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default TrekDetails
