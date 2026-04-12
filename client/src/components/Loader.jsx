import { useLanguage } from '../contexts/LanguageContext.jsx'

function Loader({ label }) {
  const { t } = useLanguage()

  return (
    <div className="flex items-center justify-center gap-3 py-10 text-sm text-slate-600">
      <span className="h-3 w-3 animate-pulse rounded-full bg-blue-600" />
      {label || t('common.loading')}
    </div>
  )
}

export default Loader
