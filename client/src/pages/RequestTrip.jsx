import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSubmitInquiryMutation } from '../api/trekApi.js'
import { useLanguage } from '../contexts/LanguageContext.jsx'

const copyByLanguage = {
  en: {
    heroEyebrow: 'Request a Trip',
    heroTitle: 'Plan your full trip with a responsive request form',
    heroBody:
      'Share your destination, dates, group size, and trip notes. This page uses a full-width layout and stays mobile responsive too.',
    infoEyebrow: 'Why use this form',
    infoTitle: 'Send your trip request directly to our team',
    infoBody:
      'After submission, the request is stored in the admin inquiry list, a thank-you email can be sent to the traveler, and the same details can be forwarded to the admin mailbox.',
    infoBullets: [
      'Email is compulsory so our team can reply properly.',
      'The page is designed as a full-screen travel form and remains mobile responsive.',
      'Trip details are delivered to the admin notification inbox.',
      'A thank-you email can be sent from the configured Gmail SMTP account.',
    ],
    notificationFlow: 'Notification flow',
    travelerMail: 'Traveler thank-you email',
    adminMail: 'Admin notification email',
    formEyebrow: 'Trip request form',
    formTitle: 'Tell us what kind of journey you want',
    labels: {
      name: 'Full name',
      email: 'Email address',
      phone: 'Phone',
      country: 'Country',
      destination: 'Destination',
      travelDate: 'Preferred travel date',
      duration: 'Trip duration',
      groupSize: 'Group size',
      budget: 'Approximate budget',
      message: 'Trip details',
    },
    placeholders: {
      name: 'Your full name',
      email: 'you@example.com',
      phone: '+977 98xxxxxxx',
      country: 'Your country',
      destination: 'Everest, Annapurna, Langtang...',
      budget: 'USD 1500 - 2500',
      message:
        'Tell us about route preference, fitness level, accommodation style, or any special request.',
    },
    durationPlaceholder: 'Select duration',
    durationOptions: [
      { value: 'Short (1-7 days)', label: 'Short (1-7 days)' },
      { value: 'Medium (8-14 days)', label: 'Medium (8-14 days)' },
      { value: 'Long (15+ days)', label: 'Long (15+ days)' },
      { value: 'Custom Duration', label: 'Custom duration' },
    ],
    footerNote:
      'This full-screen form is optimized for desktop and mobile trip planning.',
    success:
      'Trip request submitted. A thank-you email has been sent to your inbox.',
    warning:
      'Trip request submitted. Email delivery will work after SMTP is configured on the server.',
    error: 'Unable to submit your trip request right now. Please try again.',
    validation: {
      name: 'Full name is required',
      email: 'A valid email is required',
      destination: 'Destination is required',
      duration: 'Select a trip duration',
      groupSize: 'Group size must be at least 1',
      message: 'Please add a few trip details',
    },
    submitting: 'Submitting...',
    submit: 'Submit Trip Request',
  },
  hi: {
    heroEyebrow: 'यात्रा अनुरोध',
    heroTitle: 'रेस्पॉन्सिव अनुरोध फ़ॉर्म से पूरी यात्रा की योजना बनाएँ',
    heroBody:
      'अपना गंतव्य, तिथियाँ, समूह आकार और यात्रा नोट्स साझा करें। यह पेज फुल-स्क्रीन लेआउट में है और मोबाइल पर भी सही काम करता है।',
    infoEyebrow: 'यह फ़ॉर्म क्यों उपयोग करें',
    infoTitle: 'अपना यात्रा अनुरोध सीधे हमारी टीम को भेजें',
    infoBody:
      'फ़ॉर्म जमा होने के बाद विवरण एडमिन सूची में सुरक्षित होता है, यात्री को धन्यवाद ईमेल भेजा जा सकता है, और वही जानकारी एडमिन मेलबॉक्स में भी जाती है।',
    infoBullets: [
      'सही उत्तर देने के लिए ईमेल अनिवार्य है।',
      'यह पेज फुल-स्क्रीन ट्रैवल फ़ॉर्म है और मोबाइल पर भी रेस्पॉन्सिव रहता है।',
      'यात्रा विवरण एडमिन सूचना इनबॉक्स में पहुँचते हैं।',
      'धन्यवाद ईमेल कॉन्फ़िगर किए गए Gmail SMTP से भेजा जा सकता है।',
    ],
    notificationFlow: 'सूचना प्रवाह',
    travelerMail: 'यात्री धन्यवाद ईमेल',
    adminMail: 'एडमिन सूचना ईमेल',
    formEyebrow: 'यात्रा अनुरोध फ़ॉर्म',
    formTitle: 'हमें बताइए कि आप कैसी यात्रा चाहते हैं',
    labels: {
      name: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फ़ोन',
      country: 'देश',
      destination: 'गंतव्य',
      travelDate: 'पसंदीदा यात्रा तिथि',
      duration: 'यात्रा अवधि',
      groupSize: 'समूह आकार',
      budget: 'अनुमानित बजट',
      message: 'यात्रा विवरण',
    },
    placeholders: {
      name: 'अपना पूरा नाम',
      email: 'you@example.com',
      phone: '+977 98xxxxxxx',
      country: 'आपका देश',
      destination: 'एवरेस्ट, अन्नपूर्णा, लाङटाङ...',
      budget: 'USD 1500 - 2500',
      message: 'मार्ग पसंद, फिटनेस स्तर, आवास शैली या विशेष अनुरोध बताइए।',
    },
    durationPlaceholder: 'अवधि चुनें',
    durationOptions: [
      { value: 'Short (1-7 days)', label: 'छोटी (1-7 दिन)' },
      { value: 'Medium (8-14 days)', label: 'मध्यम (8-14 दिन)' },
      { value: 'Long (15+ days)', label: 'लंबी (15+ दिन)' },
      { value: 'Custom Duration', label: 'कस्टम अवधि' },
    ],
    footerNote: 'यह फुल-स्क्रीन फ़ॉर्म डेस्कटॉप और मोबाइल यात्रा योजना के लिए अनुकूलित है।',
    success: 'यात्रा अनुरोध जमा हो गया है। धन्यवाद ईमेल आपके इनबॉक्स में भेज दिया गया है।',
    warning: 'यात्रा अनुरोध जमा हो गया है। SMTP कॉन्फ़िगर होने के बाद ईमेल भी भेजे जाएँगे।',
    error: 'इस समय आपका यात्रा अनुरोध जमा नहीं हो सका। कृपया पुनः प्रयास करें।',
    validation: {
      name: 'पूरा नाम आवश्यक है',
      email: 'मान्य ईमेल आवश्यक है',
      destination: 'गंतव्य आवश्यक है',
      duration: 'यात्रा अवधि चुनें',
      groupSize: 'समूह आकार कम से कम 1 होना चाहिए',
      message: 'कृपया कुछ यात्रा विवरण लिखें',
    },
    submitting: 'जमा किया जा रहा है...',
    submit: 'यात्रा अनुरोध भेजें',
  },
  ne: {
    heroEyebrow: 'यात्रा अनुरोध',
    heroTitle: 'रेस्पोन्सिभ फारमबाट पूरा यात्रा योजना बनाउनुहोस्',
    heroBody:
      'गन्तव्य, मिति, समूह आकार र यात्रा नोट साझा गर्नुहोस्। यो पृष्ठ फुल-स्क्रिन लेआउटमा छ र मोबाइलमा पनि राम्रोसँग काम गर्छ।',
    infoEyebrow: 'यो फारम किन प्रयोग गर्ने',
    infoTitle: 'आफ्नो यात्रा अनुरोध सिधै हाम्रो टोलीमा पठाउनुहोस्',
    infoBody:
      'फारम पेश भएपछि विवरण एडमिन सूचीमा सुरक्षित हुन्छ, यात्रुलाई धन्यवाद इमेल पठाउन सकिन्छ, र उही जानकारी एडमिन मेलबक्समा पनि जान्छ।',
    infoBullets: [
      'सही जवाफ दिन इमेल अनिवार्य छ।',
      'यो पृष्ठ फुल-स्क्रिन ट्राभल फारम हो र मोबाइलमा पनि रेस्पोन्सिभ छ।',
      'यात्रा विवरण एडमिन सूचना इनबक्समा पुग्छ।',
      'धन्यवाद इमेल कन्फिगर गरिएको Gmail SMTP बाट पठाउन सकिन्छ।',
    ],
    notificationFlow: 'सूचना प्रवाह',
    travelerMail: 'यात्री धन्यवाद इमेल',
    adminMail: 'एडमिन सूचना इमेल',
    formEyebrow: 'यात्रा अनुरोध फारम',
    formTitle: 'तपाईं कस्तो यात्रा चाहनुहुन्छ हामीलाई बताउनुहोस्',
    labels: {
      name: 'पूरा नाम',
      email: 'इमेल ठेगाना',
      phone: 'फोन',
      country: 'देश',
      destination: 'गन्तव्य',
      travelDate: 'रोजिएको यात्रा मिति',
      duration: 'यात्रा अवधि',
      groupSize: 'समूह आकार',
      budget: 'अनुमानित बजेट',
      message: 'यात्रा विवरण',
    },
    placeholders: {
      name: 'तपाईंको पूरा नाम',
      email: 'you@example.com',
      phone: '+977 98xxxxxxx',
      country: 'तपाईंको देश',
      destination: 'एभरेस्ट, अन्नपूर्ण, लाङटाङ...',
      budget: 'USD 1500 - 2500',
      message: 'मार्ग रुचि, फिटनेस स्तर, बसोबास शैली वा विशेष अनुरोध लेख्नुहोस्।',
    },
    durationPlaceholder: 'अवधि छान्नुहोस्',
    durationOptions: [
      { value: 'Short (1-7 days)', label: 'छोटो (1-7 दिन)' },
      { value: 'Medium (8-14 days)', label: 'मध्यम (8-14 दिन)' },
      { value: 'Long (15+ days)', label: 'लामो (15+ दिन)' },
      { value: 'Custom Duration', label: 'कस्टम अवधि' },
    ],
    footerNote: 'यो फुल-स्क्रिन फारम डेस्कटप र मोबाइल यात्रा योजनाका लागि अनुकूलित गरिएको छ।',
    success: 'यात्रा अनुरोध पेश भयो। धन्यवाद इमेल तपाईंको इनबक्समा पठाइएको छ।',
    warning: 'यात्रा अनुरोध पेश भयो। SMTP कन्फिगर भएपछि इमेल पनि पठाइनेछ।',
    error: 'अहिले तपाईंको यात्रा अनुरोध पेश गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
    validation: {
      name: 'पूरा नाम आवश्यक छ',
      email: 'मान्य इमेल आवश्यक छ',
      destination: 'गन्तव्य आवश्यक छ',
      duration: 'यात्रा अवधि छान्नुहोस्',
      groupSize: 'समूह आकार कम्तीमा 1 हुनुपर्छ',
      message: 'कृपया केही यात्रा विवरण लेख्नुहोस्',
    },
    submitting: 'पेश हुँदैछ...',
    submit: 'यात्रा अनुरोध पठाउनुहोस्',
  },
  ja: {
    heroEyebrow: '旅行依頼',
    heroTitle: 'レスポンシブな依頼フォームで旅全体を計画',
    heroBody:
      '目的地、日程、人数、旅のメモを共有してください。このページは全幅レイアウトで、モバイルにも対応しています。',
    infoEyebrow: 'このフォームを使う理由',
    infoTitle: '旅行依頼を直接チームへ送信',
    infoBody:
      '送信後、内容は管理画面の問い合わせ一覧に保存され、旅行者へのお礼メールや管理者通知メールも送信できます。',
    infoBullets: [
      '正しく返信するためメールアドレスは必須です。',
      'このページは全画面の旅行フォームとして設計され、モバイルにも対応しています。',
      '入力内容は管理者通知メールにも送られます。',
      '設定済み Gmail SMTP からお礼メールを送信できます。',
    ],
    notificationFlow: '通知の流れ',
    travelerMail: '旅行者へのお礼メール',
    adminMail: '管理者通知メール',
    formEyebrow: '旅行依頼フォーム',
    formTitle: '希望する旅の内容を教えてください',
    labels: {
      name: '氏名',
      email: 'メールアドレス',
      phone: '電話番号',
      country: '国',
      destination: '目的地',
      travelDate: '希望出発日',
      duration: '旅行日程',
      groupSize: '人数',
      budget: '概算予算',
      message: '旅の詳細',
    },
    placeholders: {
      name: 'お名前',
      email: 'you@example.com',
      phone: '+977 98xxxxxxx',
      country: 'お住まいの国',
      destination: 'エベレスト、アンナプルナ、ランタン...',
      budget: 'USD 1500 - 2500',
      message: '希望ルート、体力、宿泊スタイル、特別な要望を入力してください。',
    },
    durationPlaceholder: '日程を選択',
    durationOptions: [
      { value: 'Short (1-7 days)', label: '短期 (1-7日)' },
      { value: 'Medium (8-14 days)', label: '中期 (8-14日)' },
      { value: 'Long (15+ days)', label: '長期 (15日以上)' },
      { value: 'Custom Duration', label: 'カスタム日程' },
    ],
    footerNote: 'この全幅フォームはデスクトップとモバイルの旅行計画向けに最適化されています。',
    success: '旅行依頼を送信しました。お礼メールを送信しました。',
    warning: '旅行依頼を送信しました。SMTP 設定後にメール送信も有効になります。',
    error: '現在旅行依頼を送信できません。後ほどもう一度お試しください。',
    validation: {
      name: '氏名は必須です',
      email: '有効なメールアドレスが必要です',
      destination: '目的地は必須です',
      duration: '日程を選択してください',
      groupSize: '人数は1以上で入力してください',
      message: '旅の詳細を入力してください',
    },
    submitting: '送信中...',
    submit: '旅行依頼を送信',
  },
  zh: {
    heroEyebrow: '行程申请',
    heroTitle: '通过响应式申请表规划完整旅程',
    heroBody:
      '请填写目的地、日期、人数和行程要求。该页面采用全宽布局，并兼顾移动端体验。',
    infoEyebrow: '为什么使用此表单',
    infoTitle: '将您的行程申请直接发送给我们的团队',
    infoBody:
      '提交后，申请会保存到后台咨询列表，同时可以向旅客发送感谢邮件，并向管理员发送同样的表单内容。',
    infoBullets: [
      '邮箱为必填项，便于我们准确回复您。',
      '该页面为全屏旅行申请表，并保持移动端响应式。',
      '行程详情会发送到管理员通知邮箱。',
      '感谢邮件可通过已配置的 Gmail SMTP 发送。',
    ],
    notificationFlow: '通知流程',
    travelerMail: '旅客感谢邮件',
    adminMail: '管理员通知邮件',
    formEyebrow: '行程申请表',
    formTitle: '告诉我们您想要怎样的旅程',
    labels: {
      name: '姓名',
      email: '邮箱地址',
      phone: '电话',
      country: '国家',
      destination: '目的地',
      travelDate: '希望出发日',
      duration: '行程时长',
      groupSize: '人数',
      budget: '预算范围',
      message: '行程详情',
    },
    placeholders: {
      name: '您的姓名',
      email: 'you@example.com',
      phone: '+977 98xxxxxxx',
      country: '您的国家',
      destination: '珠峰、安纳布尔纳、朗塘...',
      budget: 'USD 1500 - 2500',
      message: '请说明路线偏好、体能水平、住宿要求或其他特殊需求。',
    },
    durationPlaceholder: '选择时长',
    durationOptions: [
      { value: 'Short (1-7 days)', label: '短线 (1-7天)' },
      { value: 'Medium (8-14 days)', label: '中线 (8-14天)' },
      { value: 'Long (15+ days)', label: '长线 (15天以上)' },
      { value: 'Custom Duration', label: '自定义时长' },
    ],
    footerNote: '该全屏表单已针对桌面端和移动端行程规划进行优化。',
    success: '行程申请已提交，感谢邮件已发送到您的邮箱。',
    warning: '行程申请已提交。服务器配置 SMTP 后即可正常发送邮件。',
    error: '当前无法提交您的行程申请，请稍后再试。',
    validation: {
      name: '姓名为必填项',
      email: '请输入有效邮箱',
      destination: '目的地为必填项',
      duration: '请选择行程时长',
      groupSize: '人数至少为1',
      message: '请填写一些行程细节',
    },
    submitting: '提交中...',
    submit: '提交行程申请',
  },
}

function RequestTrip() {
  const { language } = useLanguage()
  const copy = copyByLanguage[language] || copyByLanguage.en
  const [submitInquiry, { isLoading }] = useSubmitInquiryMutation()
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, copy.validation.name),
        email: z.string().email(copy.validation.email),
        phone: z.string().optional(),
        country: z.string().optional(),
        destination: z.string().min(2, copy.validation.destination),
        travelDate: z.string().optional(),
        duration: z.string().min(1, copy.validation.duration),
        groupSize: z.coerce.number().min(1, copy.validation.groupSize).max(50),
        budget: z.string().optional(),
        message: z.string().min(10, copy.validation.message),
      }),
    [copy],
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      country: '',
      destination: '',
      travelDate: '',
      duration: '',
      groupSize: 1,
      budget: '',
      message: '',
    },
  })

  const [submitState, setSubmitState] = useFormStateFallback()

  const onSubmit = async (values) => {
    try {
      const response = await submitInquiry({
        requestType: 'TRIP_REQUEST',
        language,
        name: values.name,
        email: values.email,
        phone: values.phone,
        country: values.country,
        destination: values.destination,
        travelDate: values.travelDate || undefined,
        duration: values.duration,
        groupSize: values.groupSize,
        budget: values.budget,
        subject: `Trip Request - ${values.destination}`,
        message: values.message,
      }).unwrap()

      setSubmitState({
        type: response?.emailStatus?.sent ? 'success' : 'warning',
        message: response?.emailStatus?.sent ? copy.success : copy.warning,
      })
      reset()
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error?.data?.message || copy.error,
      })
    }
  }

  return (
    <div className="bg-glacier">
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80"
          alt={copy.heroEyebrow}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/60" />
        <div className="container-shell relative py-24 text-white md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-200">
            {copy.heroEyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight md:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">
            {copy.heroBody}
          </p>
        </div>
      </section>

      <section className="relative -mt-10 pb-16">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="travel-panel p-8">
              <p className="section-eyebrow">{copy.infoEyebrow}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.infoTitle}</h2>
              <p className="mt-4 text-sm leading-8 text-slate-600">{copy.infoBody}</p>

              <ul className="travel-checklist mt-6 space-y-3">
                {copy.infoBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-8 border border-stone-200 bg-stone-50 p-5 text-sm leading-7 text-slate-600">
                <p className="font-semibold text-ink">{copy.notificationFlow}</p>
                <p className="mt-2">
                  {copy.travelerMail}: <strong>Configured SMTP sender</strong>
                </p>
                <p>
                  {copy.adminMail}: <strong>Configured admin inbox</strong>
                </p>
              </div>
            </div>

            <div className="travel-panel p-6 md:p-8 lg:p-10">
              <p className="section-eyebrow">{copy.formEyebrow}</p>
              <h2 className="mt-3 font-display text-4xl text-ink">{copy.formTitle}</h2>

              {(submitState.message || isSubmitSuccessful) && (
                <div
                  className={`mt-6 border px-4 py-4 text-sm ${
                    submitState.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : submitState.type === 'warning'
                        ? 'border-amber-200 bg-amber-50 text-amber-800'
                        : 'border-rose-200 bg-rose-50 text-rose-700'
                  }`}
                >
                  {submitState.message}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.name}
                  </label>
                  <input
                    type="text"
                    {...register('name')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.name}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.email}
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.email}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.phone}
                  </label>
                  <input
                    type="text"
                    {...register('phone')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.phone}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.country}
                  </label>
                  <input
                    type="text"
                    {...register('country')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.country}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.destination}
                  </label>
                  <input
                    type="text"
                    {...register('destination')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.destination}
                  />
                  {errors.destination && (
                    <p className="mt-1 text-xs text-rose-600">{errors.destination.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.travelDate}
                  </label>
                  <input type="date" {...register('travelDate')} className="travel-input mt-2" />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.duration}
                  </label>
                  <select {...register('duration')} className="travel-select mt-2">
                    <option value="">{copy.durationPlaceholder}</option>
                    {copy.durationOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.duration && (
                    <p className="mt-1 text-xs text-rose-600">{errors.duration.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.groupSize}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    {...register('groupSize')}
                    className="travel-input mt-2"
                  />
                  {errors.groupSize && (
                    <p className="mt-1 text-xs text-rose-600">{errors.groupSize.message}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.budget}
                  </label>
                  <input
                    type="text"
                    {...register('budget')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.budget}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {copy.labels.message}
                  </label>
                  <textarea
                    rows="6"
                    {...register('message')}
                    className="travel-input mt-2"
                    placeholder={copy.placeholders.message}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>
                  )}
                </div>

                <div className="md:col-span-2 flex flex-col gap-4 border-t border-stone-200 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-7 text-slate-600">{copy.footerNote}</p>
                  <button type="submit" className="travel-button" disabled={isLoading}>
                    {isLoading ? copy.submitting : copy.submit}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function useFormStateFallback() {
  const [state, setState] = useState({
    type: 'success',
    message: '',
  })
  return [state, setState]
}

export default RequestTrip
