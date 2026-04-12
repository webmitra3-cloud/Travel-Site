import nodemailer from 'nodemailer'
import env from '../config/env.js'

let transporter

const mailCopy = {
  en: {
    travelerSubject: 'Thank you for your trip request',
    travelerHeading: 'Thank you for your trip request',
    travelerGreeting: 'Dear {name},',
    travelerBody:
      'We have received your request and our team will contact you shortly.',
    adminSubjectPrefix: 'New trip request',
    adminHeading: 'New trip request received',
    adminIntro: 'A new trip request has been submitted.',
    closing: 'Regards',
    company: 'Everest Encounter Treks & Expedition',
    labels: {
      destination: 'Destination',
      travelDate: 'Preferred travel date',
      groupSize: 'Group size',
      duration: 'Duration',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      country: 'Country',
      budget: 'Budget',
      subject: 'Subject',
      message: 'Message',
    },
    missing: 'Not specified',
  },
  hi: {
    travelerSubject: 'आपके यात्रा अनुरोध के लिए धन्यवाद',
    travelerHeading: 'आपके यात्रा अनुरोध के लिए धन्यवाद',
    travelerGreeting: 'प्रिय {name},',
    travelerBody: 'हमने आपका अनुरोध प्राप्त कर लिया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।',
    adminSubjectPrefix: 'नया यात्रा अनुरोध',
    adminHeading: 'नया यात्रा अनुरोध प्राप्त हुआ',
    adminIntro: 'एक नया यात्रा अनुरोध जमा किया गया है।',
    closing: 'सादर',
    company: 'Everest Encounter Treks & Expedition',
    labels: {
      destination: 'गंतव्य',
      travelDate: 'पसंदीदा यात्रा तिथि',
      groupSize: 'समूह आकार',
      duration: 'अवधि',
      name: 'नाम',
      email: 'ईमेल',
      phone: 'फ़ोन',
      country: 'देश',
      budget: 'बजट',
      subject: 'विषय',
      message: 'संदेश',
    },
    missing: 'उल्लेख नहीं किया गया',
  },
  ne: {
    travelerSubject: 'तपाईंको यात्रा अनुरोधका लागि धन्यवाद',
    travelerHeading: 'तपाईंको यात्रा अनुरोधका लागि धन्यवाद',
    travelerGreeting: 'प्रिय {name},',
    travelerBody: 'हामीले तपाईंको अनुरोध प्राप्त गरेका छौँ। हाम्रो टोलीले छिट्टै सम्पर्क गर्नेछ।',
    adminSubjectPrefix: 'नयाँ यात्रा अनुरोध',
    adminHeading: 'नयाँ यात्रा अनुरोध प्राप्त भयो',
    adminIntro: 'नयाँ यात्रा अनुरोध पेश गरिएको छ।',
    closing: 'सादर',
    company: 'Everest Encounter Treks & Expedition',
    labels: {
      destination: 'गन्तव्य',
      travelDate: 'रोजिएको यात्रा मिति',
      groupSize: 'समूह आकार',
      duration: 'अवधि',
      name: 'नाम',
      email: 'इमेल',
      phone: 'फोन',
      country: 'देश',
      budget: 'बजेट',
      subject: 'विषय',
      message: 'सन्देश',
    },
    missing: 'उल्लेख छैन',
  },
  ja: {
    travelerSubject: '旅行依頼ありがとうございます',
    travelerHeading: '旅行依頼ありがとうございます',
    travelerGreeting: '{name} 様',
    travelerBody: 'ご依頼を受け取りました。担当チームよりまもなくご連絡いたします。',
    adminSubjectPrefix: '新しい旅行依頼',
    adminHeading: '新しい旅行依頼を受信しました',
    adminIntro: '新しい旅行依頼が送信されました。',
    closing: 'よろしくお願いいたします',
    company: 'Everest Encounter Treks & Expedition',
    labels: {
      destination: '目的地',
      travelDate: '希望出発日',
      groupSize: '人数',
      duration: '日程',
      name: '氏名',
      email: 'メール',
      phone: '電話番号',
      country: '国',
      budget: '予算',
      subject: '件名',
      message: 'メッセージ',
    },
    missing: '未入力',
  },
  zh: {
    travelerSubject: '感谢您的行程申请',
    travelerHeading: '感谢您的行程申请',
    travelerGreeting: '{name}，您好：',
    travelerBody: '我们已收到您的申请，我们的团队会尽快与您联系。',
    adminSubjectPrefix: '新的行程申请',
    adminHeading: '收到新的行程申请',
    adminIntro: '已有新的行程申请提交。',
    closing: '此致',
    company: 'Everest Encounter Treks & Expedition',
    labels: {
      destination: '目的地',
      travelDate: '希望出发日',
      groupSize: '人数',
      duration: '时长',
      name: '姓名',
      email: '邮箱',
      phone: '电话',
      country: '国家',
      budget: '预算',
      subject: '主题',
      message: '留言',
    },
    missing: '未填写',
  },
}

const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export const isMailConfigured = () =>
  Boolean(env.smtpHost && env.smtpPort && env.smtpUser && env.smtpPass)

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    })
  }
  return transporter
}

const fieldRow = (label, value) => `
  <tr>
    <td style="padding:8px 12px;border:1px solid #d6d3d1;font-weight:600;">${escapeHtml(label)}</td>
    <td style="padding:8px 12px;border:1px solid #d6d3d1;">${escapeHtml(value || '-')}</td>
  </tr>
`

const replaceName = (template, name) => template.replace('{name}', name)
const formatDate = (value) =>
  value ? new Date(value).toISOString().slice(0, 10) : ''

export const sendTripRequestEmails = async (inquiry) => {
  if (!isMailConfigured()) {
    return { sent: false, reason: 'SMTP is not configured' }
  }

  const transport = getTransporter()
  const from = env.mailFrom || env.smtpUser
  const adminEmail = env.adminInquiryEmail
  const copy = mailCopy[inquiry.language] || mailCopy.en
  const fallbackValue = (value) => value || copy.missing
  const travelDate = fallbackValue(formatDate(inquiry.travelDate))

  const travelerMail = {
    from,
    to: inquiry.email,
    subject: copy.travelerSubject,
    text: [
      replaceName(copy.travelerGreeting, inquiry.name || copy.missing),
      '',
      copy.travelerBody,
      '',
      `${copy.labels.destination}: ${fallbackValue(inquiry.destination)}`,
      `${copy.labels.travelDate}: ${travelDate}`,
      `${copy.labels.groupSize}: ${fallbackValue(inquiry.groupSize)}`,
      `${copy.labels.duration}: ${fallbackValue(inquiry.duration)}`,
      '',
      `${copy.closing},`,
      copy.company,
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;color:#21354e;line-height:1.6;">
        <h2 style="margin:0 0 16px;">${escapeHtml(copy.travelerHeading)}</h2>
        <p>${escapeHtml(replaceName(copy.travelerGreeting, inquiry.name || copy.missing))}</p>
        <p>${escapeHtml(copy.travelerBody)}</p>
        <table style="border-collapse:collapse;margin:20px 0;width:100%;max-width:560px;">
          ${fieldRow(copy.labels.destination, fallbackValue(inquiry.destination))}
          ${fieldRow(copy.labels.travelDate, travelDate)}
          ${fieldRow(copy.labels.groupSize, fallbackValue(inquiry.groupSize))}
          ${fieldRow(copy.labels.duration, fallbackValue(inquiry.duration))}
        </table>
        <p>${escapeHtml(copy.closing)},<br />${escapeHtml(copy.company)}</p>
      </div>
    `,
  }

  const adminMail = {
    from,
    to: adminEmail,
    subject: `${copy.adminSubjectPrefix}: ${inquiry.destination || inquiry.subject}`,
    text: [
      copy.adminIntro,
      '',
      `${copy.labels.name}: ${fallbackValue(inquiry.name)}`,
      `${copy.labels.email}: ${fallbackValue(inquiry.email)}`,
      `${copy.labels.phone}: ${fallbackValue(inquiry.phone)}`,
      `${copy.labels.country}: ${fallbackValue(inquiry.country)}`,
      `${copy.labels.destination}: ${fallbackValue(inquiry.destination)}`,
      `${copy.labels.travelDate}: ${travelDate}`,
      `${copy.labels.duration}: ${fallbackValue(inquiry.duration)}`,
      `${copy.labels.groupSize}: ${fallbackValue(inquiry.groupSize)}`,
      `${copy.labels.budget}: ${fallbackValue(inquiry.budget)}`,
      '',
      `${copy.labels.message}: ${fallbackValue(inquiry.message)}`,
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;color:#21354e;line-height:1.6;">
        <h2 style="margin:0 0 16px;">${escapeHtml(copy.adminHeading)}</h2>
        <p>${escapeHtml(copy.adminIntro)}</p>
        <table style="border-collapse:collapse;margin:20px 0;width:100%;max-width:720px;">
          ${fieldRow(copy.labels.name, fallbackValue(inquiry.name))}
          ${fieldRow(copy.labels.email, fallbackValue(inquiry.email))}
          ${fieldRow(copy.labels.phone, fallbackValue(inquiry.phone))}
          ${fieldRow(copy.labels.country, fallbackValue(inquiry.country))}
          ${fieldRow(copy.labels.destination, fallbackValue(inquiry.destination))}
          ${fieldRow(copy.labels.travelDate, travelDate)}
          ${fieldRow(copy.labels.duration, fallbackValue(inquiry.duration))}
          ${fieldRow(copy.labels.groupSize, fallbackValue(inquiry.groupSize))}
          ${fieldRow(copy.labels.budget, fallbackValue(inquiry.budget))}
          ${fieldRow(copy.labels.subject, fallbackValue(inquiry.subject))}
          ${fieldRow(copy.labels.message, fallbackValue(inquiry.message))}
        </table>
      </div>
    `,
  }

  await Promise.all([transport.sendMail(travelerMail), transport.sendMail(adminMail)])

  return { sent: true }
}

const bookingFieldRow = (label, value) => fieldRow(label, value || '-')

const formatTripDate = (value) =>
  value ? new Date(value).toISOString().slice(0, 10) : 'Not scheduled'

const buildBookingEmailCopy = (booking) => ({
  trekName: booking.trek?.name || booking.trekNameSnapshot || 'Your trip',
  travelerName: booking.user?.name || booking.contactName || 'Traveler',
  startDate: formatTripDate(booking.startDate),
  groupSize: booking.groupSize || 1,
  requestCode: booking.requestCode || booking._id?.toString() || '',
  ownerName: booking.assignedOwnerName || 'Everest Encounter Team',
  ownerEmail: booking.assignedOwnerEmail || env.adminInquiryEmail,
  ownerPhone: booking.assignedOwnerPhone || '',
  adminNotes: booking.adminNotes || booking.latestUpdate || 'Your trip has been confirmed.',
  meetingPoint: booking.meetingPoint || booking.pickupLocation || 'Shared after confirmation',
})

export const sendBookingConfirmedEmail = async (booking) => {
  if (!isMailConfigured()) {
    return { sent: false, reason: 'SMTP is not configured' }
  }

  const travelerEmail = booking.user?.email
  if (!travelerEmail) {
    return { sent: false, reason: 'Traveler email is missing' }
  }

  const details = buildBookingEmailCopy(booking)
  const transport = getTransporter()
  const from = env.mailFrom || env.smtpUser

  await transport.sendMail({
    from,
    to: travelerEmail,
    subject: `Trip confirmed: ${details.trekName}`,
    text: [
      `Hello ${details.travelerName},`,
      '',
      `Your trip request for ${details.trekName} has been confirmed.`,
      `Request code: ${details.requestCode}`,
      `Start date: ${details.startDate}`,
      `Group size: ${details.groupSize}`,
      `Trip owner: ${details.ownerName}`,
      `Owner email: ${details.ownerEmail}`,
      `Owner phone: ${details.ownerPhone || 'Shared inside your profile'}`,
      `Meeting point: ${details.meetingPoint}`,
      '',
      `Update from our team: ${details.adminNotes}`,
      '',
      'You can review the full trip details inside your profile dashboard.',
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;color:#21354e;line-height:1.6;">
        <h2 style="margin:0 0 16px;">Your trip is confirmed</h2>
        <p>Hello ${escapeHtml(details.travelerName)},</p>
        <p>Your request for <strong>${escapeHtml(details.trekName)}</strong> is now confirmed.</p>
        <table style="border-collapse:collapse;margin:20px 0;width:100%;max-width:680px;">
          ${bookingFieldRow('Request code', details.requestCode)}
          ${bookingFieldRow('Start date', details.startDate)}
          ${bookingFieldRow('Group size', details.groupSize)}
          ${bookingFieldRow('Trip owner', details.ownerName)}
          ${bookingFieldRow('Owner email', details.ownerEmail)}
          ${bookingFieldRow('Owner phone', details.ownerPhone || 'Shared in profile')}
          ${bookingFieldRow('Meeting point', details.meetingPoint)}
          ${bookingFieldRow('Latest update', details.adminNotes)}
        </table>
        <p>You can see notifications, contact details, and chat history in your profile dashboard.</p>
      </div>
    `,
  })

  return { sent: true }
}

export const sendTripReminderEmail = async (booking, reminderThreshold) => {
  if (!isMailConfigured()) {
    return { sent: false, reason: 'SMTP is not configured' }
  }

  const travelerEmail = booking.user?.email
  if (!travelerEmail) {
    return { sent: false, reason: 'Traveler email is missing' }
  }

  const details = buildBookingEmailCopy(booking)
  const transport = getTransporter()
  const from = env.mailFrom || env.smtpUser

  await transport.sendMail({
    from,
    to: travelerEmail,
    subject: `${details.trekName} starts in ${reminderThreshold} day${reminderThreshold === 1 ? '' : 's'}`,
    text: [
      `Hello ${details.travelerName},`,
      '',
      `This is your ${reminderThreshold}-day trip reminder for ${details.trekName}.`,
      `Start date: ${details.startDate}`,
      `Meeting point: ${details.meetingPoint}`,
      `Trip owner: ${details.ownerName}`,
      `Owner email: ${details.ownerEmail}`,
      '',
      `Latest update: ${details.adminNotes}`,
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;color:#21354e;line-height:1.6;">
        <h2 style="margin:0 0 16px;">Trip reminder</h2>
        <p>Hello ${escapeHtml(details.travelerName)},</p>
        <p>Your trip <strong>${escapeHtml(details.trekName)}</strong> begins in ${reminderThreshold} day${reminderThreshold === 1 ? '' : 's'}.</p>
        <table style="border-collapse:collapse;margin:20px 0;width:100%;max-width:680px;">
          ${bookingFieldRow('Start date', details.startDate)}
          ${bookingFieldRow('Meeting point', details.meetingPoint)}
          ${bookingFieldRow('Trip owner', details.ownerName)}
          ${bookingFieldRow('Owner email', details.ownerEmail)}
          ${bookingFieldRow('Owner phone', details.ownerPhone || 'Shared in profile')}
          ${bookingFieldRow('Latest update', details.adminNotes)}
        </table>
      </div>
    `,
  })

  return { sent: true }
}
