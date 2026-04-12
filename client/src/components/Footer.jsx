import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'

function Footer() {
  const { language } = useLanguage()

  const copyByLanguage = {
    en: {
      tagline: 'Treks & Expeditions',
      blurb:
        'Tailormade trekking holidays, scenic adventures, pilgrimage departures, and guided Himalayan journeys arranged from Kathmandu.',
      quickLinks: 'Quick Links',
      popularRegions: 'Popular Regions',
      contact: 'Contact',
      home: 'Home',
      packages: 'Packages',
      guide: 'Travel Guide',
      gallery: 'Gallery',
      requestTrip: 'Request Trip',
      everest: 'Everest Region',
      annapurna: 'Annapurna Region',
      langtang: 'Langtang Region',
      tailormade: 'Tailormade Departures',
      address: 'Thamel, Kathmandu, Nepal',
      openDaily: 'Open daily for trek planning, departures, and support.',
      closing: 'Tailormade Himalayan journeys from Nepal',
    },
    hi: {
      tagline: 'ट्रेक्स और एक्सपेडिशन्स',
      blurb: 'काठमांडू से व्यवस्थित निजी ट्रेक, दर्शनीय यात्राएँ और निर्देशित हिमालयी सफर।',
      quickLinks: 'त्वरित लिंक',
      popularRegions: 'लोकप्रिय क्षेत्र',
      contact: 'संपर्क',
      home: 'होम',
      packages: 'पैकेज',
      guide: 'यात्रा गाइड',
      gallery: 'गैलरी',
      requestTrip: 'यात्रा अनुरोध',
      everest: 'एवरेस्ट क्षेत्र',
      annapurna: 'अन्नपूर्णा क्षेत्र',
      langtang: 'लाङटाङ क्षेत्र',
      tailormade: 'कस्टम प्रस्थान',
      address: 'थमेल, काठमांडू, नेपाल',
      openDaily: 'ट्रेक योजना और सहायता के लिए प्रतिदिन खुले हैं।',
      closing: 'नेपाल से तैयार की गई हिमालयी यात्राएँ',
    },
    ne: {
      tagline: 'ट्रेक्स एन्ड एक्सपेडिसन्स',
      blurb: 'काठमाडौंबाट व्यवस्थित निजी ट्रेक, दृश्यात्मक यात्रा र निर्देशित हिमाली कार्यक्रमहरू।',
      quickLinks: 'द्रुत लिङ्क',
      popularRegions: 'लोकप्रिय क्षेत्र',
      contact: 'सम्पर्क',
      home: 'होम',
      packages: 'प्याकेज',
      guide: 'यात्रा गाइड',
      gallery: 'ग्यालरी',
      requestTrip: 'यात्रा अनुरोध',
      everest: 'एभरेस्ट क्षेत्र',
      annapurna: 'अन्नपूर्ण क्षेत्र',
      langtang: 'लाङटाङ क्षेत्र',
      tailormade: 'कस्टम प्रस्थान',
      address: 'ठमेल, काठमाडौं, नेपाल',
      openDaily: 'ट्रेक योजना र सहयोगका लागि दैनिक खुला।',
      closing: 'नेपालबाट तयार गरिएका हिमाली यात्राहरू',
    },
    ja: {
      tagline: 'トレック & エクスペディション',
      blurb: 'カトマンズ発のオーダーメイドトレッキングとガイド付きヒマラヤ旅程をご案内します。',
      quickLinks: 'クイックリンク',
      popularRegions: '人気エリア',
      contact: '連絡先',
      home: 'ホーム',
      packages: 'パッケージ',
      guide: '旅行ガイド',
      gallery: 'ギャラリー',
      requestTrip: '旅行依頼',
      everest: 'エベレスト地域',
      annapurna: 'アンナプルナ地域',
      langtang: 'ランタン地域',
      tailormade: 'オーダーメイド出発',
      address: 'ネパール、カトマンズ、タメル',
      openDaily: 'トレック計画とサポートのため毎日対応しています。',
      closing: 'ネパール発のオーダーメイド・ヒマラヤ旅行',
    },
    zh: {
      tagline: '徒步与探险',
      blurb: '从加德满都出发，提供定制徒步、观景之旅和专业向导喜马拉雅行程。',
      quickLinks: '快速链接',
      popularRegions: '热门地区',
      contact: '联系信息',
      home: '首页',
      packages: '行程',
      guide: '旅行指南',
      gallery: '图库',
      requestTrip: '行程申请',
      everest: '珠峰地区',
      annapurna: '安纳布尔纳地区',
      langtang: '朗塘地区',
      tailormade: '定制出发',
      address: '尼泊尔，加德满都，泰美尔',
      openDaily: '每天开放，可提供徒步规划和支持服务。',
      closing: '来自尼泊尔的定制喜马拉雅旅程',
    },
  }

  const copy = copyByLanguage[language] || copyByLanguage.en

  return (
    <footer className="mt-0 bg-pine text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
            Everest Encounter
          </p>
          <h3 className="mt-4 font-display text-3xl text-white">
            {copy.tagline}
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/75">
            {copy.blurb}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">
            {copy.quickLinks}
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li>
              <Link to="/" className="transition hover:text-white">
                {copy.home}
              </Link>
            </li>
            <li>
              <Link to="/treks" className="transition hover:text-white">
                {copy.packages}
              </Link>
            </li>
            <li>
              <Link to="/guide" className="transition hover:text-white">
                {copy.guide}
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="transition hover:text-white">
                {copy.gallery}
              </Link>
            </li>
            <li>
              <Link to="/request-trip" className="transition hover:text-white">
                {copy.requestTrip}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">
            {copy.popularRegions}
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li>
              <Link to="/treks?region=Everest" className="transition hover:text-white">
                {copy.everest}
              </Link>
            </li>
            <li>
              <Link to="/treks?region=Annapurna" className="transition hover:text-white">
                {copy.annapurna}
              </Link>
            </li>
            <li>
              <Link to="/treks?region=Langtang" className="transition hover:text-white">
                {copy.langtang}
              </Link>
            </li>
            <li>
              <Link to="/treks" className="transition hover:text-white">
                {copy.tailormade}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">
            {copy.contact}
          </h4>
          <div className="mt-5 space-y-3 text-sm leading-7 text-white/75">
            <p>{copy.address}</p>
            <p>
              <a href="mailto:info@everestencounter.com" className="transition hover:text-white">
                info@everestencounter.com
              </a>
            </p>
            <p>
              <a href="tel:+9779801025057" className="transition hover:text-white">
                +977-9801025057
              </a>
            </p>
            <p>{copy.openDaily}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-2 py-5 text-xs uppercase tracking-[0.18em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            (c) {new Date().getFullYear()} Everest Encounter Treks & Expedition Pvt.
            Ltd.
          </p>
          <p>{copy.closing}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
