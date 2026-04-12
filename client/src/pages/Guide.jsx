import { useLanguage } from '../contexts/LanguageContext.jsx'

const copyByLanguage = {
  en: {
    heroEyebrow: 'Travel Guide',
    heroTitle: 'Pre-departure guide for trekking travelers',
    heroBody:
      'Practical preparation notes covering fitness, permits, packing focus, altitude awareness, and the basics needed before you leave for the trail.',
    introEyebrow: 'Expedition planning',
    introTitle: 'Prepare properly before departure',
    introBody:
      'These notes help guests understand what to pack, what to arrange in advance, and how to travel more confidently in the Himalaya.',
    checklistEyebrow: 'Checklist',
    checklistTitle: 'Pre-departure essentials',
    checklist: [
      'Build trekking fitness with walking, stairs, and light cardio before departure.',
      'Carry valid travel documents, permits, and emergency contact details.',
      'Prepare layered clothing for changing temperatures and wind exposure.',
      'Use broken-in trekking boots, sun protection, and a reusable water bottle.',
    ],
    safetyEyebrow: 'Safety',
    safetyTitle: 'Trail safety notes',
    safety: [
      'Acclimatize gradually and report altitude symptoms as early as possible.',
      'Follow guide instructions on trail pace, weather changes, and route adjustments.',
      'Keep medicines, insurance details, and essential personal gear easy to access.',
    ],
    packingEyebrow: 'Packing focus',
    packingTitle: 'What to prioritize',
    packing: [
      {
        title: 'Clothing',
        body: 'Thermal layers, fleece, waterproof outerwear, gloves, and a warm cap for higher elevations.',
      },
      {
        title: 'Equipment',
        body: 'Daypack, headlamp, trekking poles, bottles, power bank, and basic trail accessories.',
      },
      {
        title: 'Documents',
        body: 'Passport copy, insurance papers, permits, emergency contacts, and any medical notes.',
      },
    ],
  },
  hi: {
    heroEyebrow: 'यात्रा गाइड',
    heroTitle: 'ट्रेकिंग यात्रियों के लिए प्रस्थान-पूर्व गाइड',
    heroBody: 'फिटनेस, परमिट, पैकिंग और ऊँचाई जागरूकता पर व्यावहारिक तैयारी नोट्स।',
    introEyebrow: 'अभियान योजना',
    introTitle: 'प्रस्थान से पहले सही तैयारी करें',
    introBody: 'ये नोट्स बताते हैं कि क्या पैक करना है, क्या पहले से तैयार करना है और कैसे अधिक आत्मविश्वास से यात्रा करनी है।',
    checklistEyebrow: 'चेकलिस्ट',
    checklistTitle: 'प्रस्थान-पूर्व आवश्यकताएँ',
    checklist: [
      'प्रस्थान से पहले पैदल चलना, सीढ़ियाँ और हल्का कार्डियो करके फिटनेस बनाएँ।',
      'मान्य यात्रा दस्तावेज, परमिट और आपातकालीन संपर्क साथ रखें।',
      'बदलते तापमान और हवा के लिए परतदार कपड़े तैयार करें।',
      'पहने हुए ट्रेकिंग बूट, धूप सुरक्षा और पुन: उपयोग की पानी की बोतल रखें।',
    ],
    safetyEyebrow: 'सुरक्षा',
    safetyTitle: 'ट्रेल सुरक्षा नोट्स',
    safety: [
      'धीरे-धीरे अनुकूलन करें और ऊँचाई के लक्षण जल्द बताएं।',
      'मार्ग गति, मौसम बदलाव और रूट समायोजन पर गाइड के निर्देश मानें।',
      'दवाइयाँ, बीमा विवरण और जरूरी सामान आसान पहुँच में रखें।',
    ],
    packingEyebrow: 'पैकिंग फोकस',
    packingTitle: 'किन चीज़ों को प्राथमिकता दें',
    packing: [
      { title: 'कपड़े', body: 'थर्मल लेयर, फ्लीस, वाटरप्रूफ कपड़े, दस्ताने और गरम टोपी।' },
      { title: 'उपकरण', body: 'डेपैक, हेडलैम्प, ट्रेकिंग पोल, बोतलें, पावर बैंक और बेसिक एक्सेसरीज़।' },
      { title: 'दस्तावेज़', body: 'पासपोर्ट कॉपी, बीमा कागज़, परमिट, आपातकालीन संपर्क और मेडिकल नोट्स।' },
    ],
  },
  ne: {
    heroEyebrow: 'यात्रा गाइड',
    heroTitle: 'ट्रेकिङ यात्रुका लागि प्रस्थानपूर्व गाइड',
    heroBody: 'फिटनेस, परमिट, प्याकिङ र उचाइ सचेतनाबारे व्यावहारिक तयारी नोटहरू।',
    introEyebrow: 'अभियान योजना',
    introTitle: 'प्रस्थानअघि सही तयारी गर्नुहोस्',
    introBody: 'यी नोटहरूले के प्याक गर्ने र पहिले के मिलाउने भन्ने कुरा बुझ्न मद्दत गर्छन्।',
    checklistEyebrow: 'चेकलिस्ट',
    checklistTitle: 'प्रस्थानपूर्व आवश्यक कुरा',
    checklist: [
      'प्रस्थानअघि हिँडाइ, सिँढी र हल्का कार्डियोबाट फिटनेस बढाउनुहोस्।',
      'मान्य यात्रा कागजात, परमिट र आपतकालीन सम्पर्क साथमा राख्नुहोस्।',
      'बदलिँदो तापक्रम र हावाका लागि तहगत कपडा तयार गर्नुहोस्।',
      'पहिले लगाएका ट्रेकिङ बुट, घामबाट सुरक्षा र पुनः प्रयोग हुने पानीको बोतल प्रयोग गर्नुहोस्।',
    ],
    safetyEyebrow: 'सुरक्षा',
    safetyTitle: 'पदमार्ग सुरक्षा नोट',
    safety: [
      'बिस्तारै अनुकूलन गर्नुहोस् र उचाइका लक्षण छिट्टै जानकारी दिनुहोस्।',
      'मार्ग गति, मौसम परिवर्तन र रुट समायोजनबारे गाइडका निर्देशन पालना गर्नुहोस्।',
      'औषधि, बीमा विवरण र आवश्यक व्यक्तिगत सामग्री सजिलै भेटिने ठाउँमा राख्नुहोस्।',
    ],
    packingEyebrow: 'प्याकिङ फोकस',
    packingTitle: 'के कुरालाई प्राथमिकता दिने',
    packing: [
      { title: 'कपडा', body: 'थर्मल लेयर, फ्लीस, वाटरप्रूफ कपडा, पञ्जा र तातो टोपी।' },
      { title: 'उपकरण', body: 'डेप्याक, हेडल्याम्प, ट्रेकिङ पोल, बोतल, पावर बैंक र आधारभूत सामग्री।' },
      { title: 'कागजात', body: 'पासपोर्ट प्रति, बीमा कागज, परमिट, आपतकालीन सम्पर्क र मेडिकल नोट।' },
    ],
  },
  ja: {
    heroEyebrow: '旅行ガイド',
    heroTitle: 'トレッキング旅行者のための出発前ガイド',
    heroBody: '体力、許可証、荷物、高度順応についての実用的な準備メモです。',
    introEyebrow: '遠征計画',
    introTitle: '出発前にしっかり準備する',
    introBody: '何を持つべきか、事前に何を整えるべきかを理解するための要点です。',
    checklistEyebrow: 'チェックリスト',
    checklistTitle: '出発前の必須項目',
    checklist: [
      '出発前にウォーキング、階段、軽い有酸素運動で体力を整えましょう。',
      '有効な渡航書類、許可証、緊急連絡先を携帯してください。',
      '気温変化と風に備えて重ね着を準備してください。',
      '履き慣れたブーツ、日焼け対策、再利用ボトルを使いましょう。',
    ],
    safetyEyebrow: '安全',
    safetyTitle: 'トレイル安全メモ',
    safety: [
      'ゆっくり高度順応し、症状が出たら早めに報告してください。',
      '歩行ペース、天候変化、ルート変更についてガイドの指示に従ってください。',
      '薬、保険情報、重要な個人装備は取り出しやすく保管しましょう。',
    ],
    packingEyebrow: '持ち物の重点',
    packingTitle: '優先したいもの',
    packing: [
      { title: '衣類', body: '保温レイヤー、フリース、防水アウター、手袋、暖かい帽子。' },
      { title: '装備', body: 'デイパック、ヘッドランプ、トレッキングポール、ボトル、モバイル充電器。' },
      { title: '書類', body: 'パスポート写し、保険書類、許可証、緊急連絡先、医療メモ。' },
    ],
  },
  zh: {
    heroEyebrow: '旅行指南',
    heroTitle: '徒步旅行者出发前指南',
    heroBody: '涵盖体能、许可、打包和高海拔注意事项的实用准备信息。',
    introEyebrow: '探险规划',
    introTitle: '出发前做好充分准备',
    introBody: '这些说明可帮助您了解该准备什么、该提前安排什么。',
    checklistEyebrow: '清单',
    checklistTitle: '出发前必备事项',
    checklist: [
      '出发前通过步行、爬楼和轻度有氧训练提升体能。',
      '携带有效旅行证件、许可和紧急联系方式。',
      '准备适合温差和风力变化的分层服装。',
      '使用穿顺脚的徒步鞋、防晒用品和可重复使用水瓶。',
    ],
    safetyEyebrow: '安全',
    safetyTitle: '步道安全提示',
    safety: [
      '循序渐进适应海拔，一旦有症状请尽早反馈。',
      '在步速、天气变化和线路调整方面遵从向导安排。',
      '药品、保险资料和重要个人装备要放在易取的位置。',
    ],
    packingEyebrow: '打包重点',
    packingTitle: '优先准备什么',
    packing: [
      { title: '服装', body: '保暖层、抓绒、防水外层、手套和保暖帽。' },
      { title: '装备', body: '日包、头灯、登山杖、水瓶、充电宝和基础附件。' },
      { title: '文件', body: '护照复印件、保险文件、许可、紧急联系人和医疗说明。' },
    ],
  },
}

function Guide() {
  const { language } = useLanguage()
  const copy = copyByLanguage[language] || copyByLanguage.en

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
        <div className="container-shell space-y-8">
          <div className="travel-panel p-8">
            <p className="section-eyebrow">{copy.introEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl text-ink">{copy.introTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              {copy.introBody}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.checklistEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl text-ink">{copy.checklistTitle}</h2>
              <ul className="travel-checklist mt-6 space-y-3">
                {copy.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="travel-panel p-8">
              <p className="section-eyebrow">{copy.safetyEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl text-ink">{copy.safetyTitle}</h2>
              <ul className="travel-checklist mt-6 space-y-3">
                {copy.safety.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="travel-panel p-8">
            <p className="section-eyebrow">{copy.packingEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl text-ink">{copy.packingTitle}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {copy.packing.map((item) => (
                <article key={item.title} className="border border-stone-200 p-6">
                  <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}

export default Guide
