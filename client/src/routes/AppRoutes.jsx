import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import Loader from '../components/Loader.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import RequireAuth from './RequireAuth.jsx'

const Home = lazy(() => import('../pages/Home.jsx'))
const TrekList = lazy(() => import('../pages/TrekList.jsx'))
const TrekDetails = lazy(() => import('../pages/TrekDetails.jsx'))
const Login = lazy(() => import('../pages/Login.jsx'))
const Register = lazy(() => import('../pages/Register.jsx'))
const Guide = lazy(() => import('../pages/Guide.jsx'))
const Gallery = lazy(() => import('../pages/Gallery.jsx'))
const RequestTrip = lazy(() => import('../pages/RequestTrip.jsx'))
const Profile = lazy(() => import('../pages/Profile.jsx'))
const AdminLayout = lazy(() => import('../admin/layout/AdminLayout.jsx'))
const DashboardPage = lazy(() => import('../admin/pages/DashboardPage.jsx'))
const HomeCmsPage = lazy(() => import('../admin/pages/HomeCmsPage.jsx'))
const HeroSlidesPage = lazy(() => import('../admin/pages/HeroSlidesPage.jsx'))
const RegionsPage = lazy(() => import('../admin/pages/RegionsPage.jsx'))
const TreksPage = lazy(() => import('../admin/pages/TreksPage.jsx'))
const TrekBuilderPage = lazy(() => import('../admin/pages/TrekBuilderPage.jsx'))
const GalleryCmsPage = lazy(() => import('../admin/pages/GalleryCmsPage.jsx'))
const ReviewsCmsPage = lazy(() => import('../admin/pages/ReviewsCmsPage.jsx'))
const GuideCmsPage = lazy(() => import('../admin/pages/GuideCmsPage.jsx'))
const ContactCmsPage = lazy(() => import('../admin/pages/ContactCmsPage.jsx'))
const BookingManagementPage = lazy(() => import('../admin/pages/BookingManagementPage.jsx'))
const InquiryManagementPage = lazy(() => import('../admin/pages/InquiryManagementPage.jsx'))
const InvoiceRecordsPage = lazy(() => import('../admin/pages/InvoiceRecordsPage.jsx'))
const SeoManagerPage = lazy(() => import('../admin/pages/SeoManagerPage.jsx'))
const MetaAdsPage = lazy(() => import('../admin/pages/MetaAdsPage.jsx'))
const CampaignPage = lazy(() => import('../admin/pages/CampaignPage.jsx'))
const MediaLibraryPage = lazy(() => import('../admin/pages/MediaLibraryPage.jsx'))
const SystemPage = lazy(() => import('../admin/pages/SystemPage.jsx'))

function AppRoutes() {
  const { t } = useLanguage()
  const pageFallback = <Loader label={t('common.loadingPage')} />

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Suspense fallback={pageFallback}><Home /></Suspense>} />
        <Route path="treks" element={<Suspense fallback={pageFallback}><TrekList /></Suspense>} />
        <Route path="treks/:id" element={<Suspense fallback={pageFallback}><TrekDetails /></Suspense>} />
        <Route path="guide" element={<Suspense fallback={pageFallback}><Guide /></Suspense>} />
        <Route path="gallery" element={<Suspense fallback={pageFallback}><Gallery /></Suspense>} />
        <Route path="request-trip" element={<Suspense fallback={pageFallback}><RequestTrip /></Suspense>} />
        <Route path="login" element={<Suspense fallback={pageFallback}><Login /></Suspense>} />
        <Route path="register" element={<Suspense fallback={pageFallback}><Register /></Suspense>} />
        <Route
          path="profile"
          element={
            <RequireAuth>
              <Suspense fallback={pageFallback}>
                <Profile />
              </Suspense>
            </RequireAuth>
          }
        />
      </Route>
      <Route
        path="admin"
        element={
          <RequireAuth role="ADMIN">
            <Suspense fallback={pageFallback}>
              <AdminLayout />
            </Suspense>
          </RequireAuth>
        }
      >
        <Route index element={<Suspense fallback={pageFallback}><DashboardPage /></Suspense>} />
        <Route path="content/home" element={<Suspense fallback={pageFallback}><HomeCmsPage /></Suspense>} />
        <Route path="content/hero" element={<Suspense fallback={pageFallback}><HeroSlidesPage /></Suspense>} />
        <Route path="content/regions" element={<Suspense fallback={pageFallback}><RegionsPage /></Suspense>} />
        <Route path="content/treks" element={<Suspense fallback={pageFallback}><TreksPage /></Suspense>} />
        <Route path="content/trek-builder" element={<Suspense fallback={pageFallback}><TrekBuilderPage /></Suspense>} />
        <Route path="content/gallery" element={<Suspense fallback={pageFallback}><GalleryCmsPage /></Suspense>} />
        <Route path="content/reviews" element={<Suspense fallback={pageFallback}><ReviewsCmsPage /></Suspense>} />
        <Route path="content/guide" element={<Suspense fallback={pageFallback}><GuideCmsPage /></Suspense>} />
        <Route path="content/contact" element={<Suspense fallback={pageFallback}><ContactCmsPage /></Suspense>} />
        <Route path="operations/bookings" element={<Suspense fallback={pageFallback}><BookingManagementPage /></Suspense>} />
        <Route path="operations/preferred-dates" element={<Suspense fallback={pageFallback}><InquiryManagementPage mode="preferred" /></Suspense>} />
        <Route path="operations/messages" element={<Suspense fallback={pageFallback}><InquiryManagementPage mode="messages" /></Suspense>} />
        <Route path="operations/invoices" element={<Suspense fallback={pageFallback}><InvoiceRecordsPage /></Suspense>} />
        <Route path="marketing/seo" element={<Suspense fallback={pageFallback}><SeoManagerPage /></Suspense>} />
        <Route path="marketing/meta-ads" element={<Suspense fallback={pageFallback}><MetaAdsPage /></Suspense>} />
        <Route path="marketing/landing" element={<Suspense fallback={pageFallback}><CampaignPage mode="landing" /></Suspense>} />
        <Route path="marketing/newsletter" element={<Suspense fallback={pageFallback}><CampaignPage mode="newsletter" /></Suspense>} />
        <Route path="media/images" element={<Suspense fallback={pageFallback}><MediaLibraryPage mode="images" /></Suspense>} />
        <Route path="media/banners" element={<Suspense fallback={pageFallback}><MediaLibraryPage mode="banners" /></Suspense>} />
        <Route path="media/uploads" element={<Suspense fallback={pageFallback}><MediaLibraryPage mode="uploads" /></Suspense>} />
        <Route path="system/users" element={<Suspense fallback={pageFallback}><SystemPage mode="users" /></Suspense>} />
        <Route path="system/settings" element={<Suspense fallback={pageFallback}><SystemPage mode="settings" /></Suspense>} />
        <Route path="system/languages" element={<Suspense fallback={pageFallback}><SystemPage mode="languages" /></Suspense>} />
        <Route path="system/currency" element={<Suspense fallback={pageFallback}><SystemPage mode="currency" /></Suspense>} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
