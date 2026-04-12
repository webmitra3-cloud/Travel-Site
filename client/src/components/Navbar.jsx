import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useLogoutMutation } from '../api/authApi.js'
import { clearCredentials } from '../app/authSlice.js'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { useCurrency } from '../contexts/CurrencyContext.jsx'
import { useGetRegionsQuery } from '../api/trekApi.js'
import { translateKnownTerm } from '../utils/localize.js'

const fallbackDestinations = [
  { id: 'everest', name: 'Everest' },
  { id: 'annapurna', name: 'Annapurna' },
  { id: 'langtang', name: 'Langtang' },
  { id: 'mustang', name: 'Mustang' },
  { id: 'manaslu', name: 'Manaslu' },
]

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold uppercase tracking-[0.18em] transition ${
    isActive ? 'text-alpine' : 'text-slate-700 hover:text-alpine'
  }`

const profileButtonClass =
  'inline-flex h-12 w-12 items-center justify-center border border-stone-300 text-slate-700 transition hover:border-alpine hover:text-alpine'

function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const [logout] = useLogoutMutation()
  const dispatch = useDispatch()
  const location = useLocation()
  const { language, setLanguage, t, languageOptions } = useLanguage()
  const { currency, setCurrency } = useCurrency()
  const { data: regionsData } = useGetRegionsQuery()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const rawRegions =
    regionsData?.items ??
    regionsData?.data?.items ??
    regionsData?.data ??
    regionsData

  const destinations = useMemo(() => {
    const items = Array.isArray(rawRegions) && rawRegions.length
      ? rawRegions
      : fallbackDestinations
    return items.slice(0, 5)
  }, [rawRegions])

  const taglineByLanguage = {
    en: 'Treks & Expeditions',
    hi: 'ट्रेक्स और एक्सपेडिशन्स',
    ne: 'ट्रेक्स एन्ड एक्सपेडिसन्स',
    ja: 'トレック & エクスペディション',
    zh: '徒步与探险',
  }

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname, location.search])

  const handleLogout = async () => {
    try {
      await logout().unwrap()
    } catch {
      // Ignore API errors and clear local state anyway.
    } finally {
      dispatch(clearCredentials())
    }
  }

  return (
    <>
      <div className="bg-pine text-white">
        <div className="container-shell flex flex-col gap-2 py-2 text-xs sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:info@everestencounter.com" className="hover:text-amber-200">
              info@everestencounter.com
            </a>
            <a href="tel:+9779801025057" className="hover:text-amber-200">
              +977-9801025057
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isAuthenticated && (
              <span className="hidden text-white/80 lg:inline">
                {t('nav.welcome')}, {user?.name || t('common.traveler')}
              </span>
            )}
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="min-w-[132px] border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 outline-none transition hover:border-amber-300"
              aria-label={t('nav.languageLabel')}
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className="min-w-[92px] border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 outline-none transition hover:border-amber-300"
              aria-label={t('nav.currencyLabel')}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="NPR">NPR</option>
            </select>
            <Link
              to="/request-trip"
              className="border border-white/25 px-3 py-1 font-semibold uppercase tracking-[0.18em] transition hover:bg-white hover:text-pine"
            >
              {t('nav.requestTrip')}
            </Link>
          </div>
        </div>
      </div>

      <header className="border-b border-stone-200 bg-white">
        <div className="container-shell">
          <div className="flex items-center justify-between py-4">
            <Link to="/" className="flex flex-col">
              <span className="font-display text-3xl leading-none text-ink">
                Everest Encounter
              </span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.35em] text-amber-700">
                {taglineByLanguage[language] || taglineByLanguage.en}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="border border-stone-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink lg:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="site-navigation"
            >
              {isMenuOpen ? t('nav.close') : t('nav.menu')}
            </button>
          </div>

          <div
            id="site-navigation"
            className={`${
              isMenuOpen ? 'block' : 'hidden'
            } border-t border-stone-200 py-4 lg:block lg:border-t lg:py-0`}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <nav className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8 lg:py-5">
                <NavLink to="/" className={navLinkClass}>
                  {t('nav.home')}
                </NavLink>

                <div className="group relative">
                  <button
                    type="button"
                    className="text-left text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:text-alpine"
                  >
                    {t('nav.destinations')}
                  </button>

                  <div className="hidden min-w-[220px] border border-stone-200 bg-white shadow-float lg:absolute lg:left-0 lg:top-full lg:z-20 lg:block lg:opacity-0 lg:transition group-hover:lg:opacity-100">
                    {destinations.map((item) => (
                      <Link
                        key={item.id || item._id || item.name}
                        to={`/treks?region=${encodeURIComponent(item.name || item.slug)}`}
                        className="block border-b border-stone-100 px-5 py-3 text-sm text-slate-600 transition hover:bg-stone-50 hover:text-alpine last:border-b-0"
                      >
                        {translateKnownTerm(item.name || item.slug, language)}
                      </Link>
                    ))}
                  </div>

                  <div className="mt-3 space-y-2 border-l border-stone-200 pl-4 lg:hidden">
                    {destinations.map((item) => (
                      <Link
                        key={`mobile-${item.id || item._id || item.name}`}
                        to={`/treks?region=${encodeURIComponent(item.name || item.slug)}`}
                        className="block text-sm text-slate-600"
                      >
                        {translateKnownTerm(item.name || item.slug, language)}
                      </Link>
                    ))}
                  </div>
                </div>

                <NavLink to="/treks" className={navLinkClass}>
                  {t('nav.packages')}
                </NavLink>
                <NavLink to="/guide" className={navLinkClass}>
                  {t('nav.guide')}
                </NavLink>
                <NavLink to="/gallery" className={navLinkClass}>
                  {t('nav.gallery')}
                </NavLink>
                <NavLink to="/request-trip" className={navLinkClass}>
                  {t('nav.requestTrip')}
                </NavLink>
                <a
                  href="mailto:info@everestencounter.com"
                  className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:text-alpine"
                >
                  {t('nav.contactUs')}
                </a>
              </nav>

              <div className="flex flex-col gap-3 pb-1 lg:flex-row lg:items-center lg:pb-0">
                {isAuthenticated ? (
                  <>
                    <span className="text-sm text-slate-600 lg:hidden">
                      {t('nav.welcome')}, {user?.name || t('common.traveler')}
                    </span>
                    {user?.role === 'ADMIN' && (
                      <NavLink
                        to="/admin"
                        className="border border-stone-300 px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-slate-700 transition hover:border-alpine hover:text-alpine"
                      >
                        CMS
                      </NavLink>
                    )}
                    <NavLink
                      to="/profile"
                      className={profileButtonClass}
                      aria-label="Profile"
                      title="Profile"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 21a8 8 0 0 0-16 0" />
                        <circle cx="12" cy="8" r="4" />
                      </svg>
                    </NavLink>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="border border-stone-300 px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-slate-700 transition hover:border-alpine hover:text-alpine"
                    >
                      {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      className="border border-stone-300 px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-slate-700 transition hover:border-alpine hover:text-alpine"
                    >
                      {t('nav.signIn')}
                    </NavLink>
                    <NavLink
                      to="/register"
                      className="border border-alpine bg-alpine px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-pine"
                    >
                      {t('nav.register')}
                    </NavLink>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
