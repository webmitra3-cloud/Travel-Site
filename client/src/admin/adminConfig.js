export const adminNavigation = [
  {
    group: 'Dashboard',
    items: [
      {
        label: 'Dashboard',
        shortLabel: 'Dashboard',
        path: '/admin',
        icon: 'dashboard',
      },
    ],
  },
  {
    group: 'Content Management',
    items: [
      {
        label: 'Home Page',
        shortLabel: 'Home Page',
        path: '/admin/content/home',
        icon: 'home',
      },
      {
        label: 'Hero Slides',
        shortLabel: 'Hero Slides',
        path: '/admin/content/hero',
        icon: 'sparkles',
      },
      {
        label: 'Regions / Destinations',
        shortLabel: 'Regions',
        path: '/admin/content/regions',
        icon: 'map',
      },
      {
        label: 'Treks / Packages',
        shortLabel: 'Treks',
        path: '/admin/content/treks',
        icon: 'mountain',
      },
      {
        label: 'Trek Details Builder',
        shortLabel: 'Detail Builder',
        path: '/admin/content/trek-builder',
        icon: 'builder',
      },
      {
        label: 'Gallery',
        shortLabel: 'Gallery',
        path: '/admin/content/gallery',
        icon: 'gallery',
      },
      {
        label: 'Reviews / Testimonials',
        shortLabel: 'Reviews',
        path: '/admin/content/reviews',
        icon: 'stars',
      },
      {
        label: 'Guide / Preparation',
        shortLabel: 'Guide',
        path: '/admin/content/guide',
        icon: 'guide',
      },
      {
        label: 'Contact / Footer',
        shortLabel: 'Contact',
        path: '/admin/content/contact',
        icon: 'contact',
      },
    ],
  },
  {
    group: 'Bookings & Inquiries',
    items: [
      {
        label: 'Booking Requests',
        shortLabel: 'Bookings',
        path: '/admin/operations/bookings',
        icon: 'calendar',
      },
      {
        label: 'Preferred Date Inquiries',
        shortLabel: 'Preferred Dates',
        path: '/admin/operations/preferred-dates',
        icon: 'clock',
      },
      {
        label: 'Contact Messages',
        shortLabel: 'Messages',
        path: '/admin/operations/messages',
        icon: 'inbox',
      },
      {
        label: 'Invoice / Receipt Records',
        shortLabel: 'Invoices',
        path: '/admin/operations/invoices',
        icon: 'receipt',
      },
    ],
  },
  {
    group: 'Marketing & SEO',
    items: [
      {
        label: 'SEO Meta Tags',
        shortLabel: 'SEO',
        path: '/admin/marketing/seo',
        icon: 'search',
      },
      {
        label: 'Meta Ads / Tracking',
        shortLabel: 'Meta Ads',
        path: '/admin/marketing/meta-ads',
        icon: 'megaphone',
      },
      {
        label: 'Campaign Landing Sections',
        shortLabel: 'Landing',
        path: '/admin/marketing/landing',
        icon: 'rocket',
      },
      {
        label: 'Newsletter / CTA Blocks',
        shortLabel: 'Newsletter',
        path: '/admin/marketing/newsletter',
        icon: 'mail',
      },
    ],
  },
  {
    group: 'Media Library',
    items: [
      {
        label: 'Images',
        shortLabel: 'Images',
        path: '/admin/media/images',
        icon: 'image',
      },
      {
        label: 'Banners',
        shortLabel: 'Banners',
        path: '/admin/media/banners',
        icon: 'layout',
      },
      {
        label: 'Upload Manager',
        shortLabel: 'Uploads',
        path: '/admin/media/uploads',
        icon: 'upload',
      },
    ],
  },
  {
    group: 'System',
    items: [
      {
        label: 'Users / Admins',
        shortLabel: 'Users',
        path: '/admin/system/users',
        icon: 'users',
      },
      {
        label: 'Settings',
        shortLabel: 'Settings',
        path: '/admin/system/settings',
        icon: 'settings',
      },
      {
        label: 'Language Settings',
        shortLabel: 'Languages',
        path: '/admin/system/languages',
        icon: 'language',
      },
      {
        label: 'Currency Settings',
        shortLabel: 'Currencies',
        path: '/admin/system/currency',
        icon: 'currency',
      },
    ],
  },
]

export const breadcrumbLabelMap = Object.fromEntries(
  adminNavigation.flatMap((section) =>
    section.items.map((item) => [item.path, item.shortLabel || item.label]),
  ),
)
