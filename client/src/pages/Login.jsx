import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLoginMutation } from '../api/authApi.js'
import { useDispatch, useSelector } from 'react-redux'
import { setCredentials } from '../app/authSlice.js'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'

function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const [login, { isLoading, error }] = useLoginMutation()
  const { t } = useLanguage()
  const schema = useMemo(
    () =>
      z.object({
        email: z.string().email(t('auth.validationEmail')),
        password: z.string().min(6, t('auth.validationPassword')),
      }),
    [t],
  )
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (!isAuthenticated) return
    navigate(user?.role === 'ADMIN' ? '/admin' : '/profile', { replace: true })
  }, [isAuthenticated, navigate, user?.role])

  const onSubmit = async (values) => {
    try {
      const response = await login(values).unwrap()
      const payload =
        response?.user ||
        response?.data?.user ||
        response?.data ||
        response
      dispatch(setCredentials({ user: payload }))
      const redirectTarget =
        payload?.role === 'ADMIN'
          ? '/admin'
          : location.state?.from?.pathname || '/profile'
      navigate(redirectTarget, { replace: true })
    } catch {
      // Error handled via RTK Query error state.
    }
  }

  return (
    <div className="container-shell py-16">
      <div className="mx-auto max-w-md">
        <div className="card-surface p-8 animate-fade-rise">
          <h1 className="font-display text-3xl text-ink">
            {t('auth.loginTitle')}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {t('auth.loginSubtitle')}
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {t('auth.email')}
              </label>
              <input
                type="email"
                {...register('email')}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {t('auth.password')}
              </label>
              <input
                type="password"
                {...register('password')}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                placeholder="********"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.password.message}
                </p>
              )}
            </div>
            {error && (
              <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {t('auth.loginFailed')}
              </div>
            )}
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
              disabled={isLoading}
            >
              {isLoading ? t('auth.processing') : t('auth.signIn')}
            </button>
          </form>
          <p className="mt-4 text-center text-sm text-slate-600">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="font-semibold text-blue-700">
              {t('auth.createOne')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
