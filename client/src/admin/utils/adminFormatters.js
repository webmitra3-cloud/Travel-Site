const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const resolveAdminAsset = (src) =>
  src?.startsWith('/uploads') ? `${apiBase}${src}` : src || ''

export const formatAdminDate = (value, options) => {
  if (!value) return 'Not set'

  return new Intl.DateTimeFormat(
    'en-US',
    options || {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    },
  ).format(new Date(value))
}

export const formatAdminDateTime = (value) =>
  formatAdminDate(value, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

export const formatAdminCurrency = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number(value || 0))
