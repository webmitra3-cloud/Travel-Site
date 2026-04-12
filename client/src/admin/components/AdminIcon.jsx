const paths = {
  dashboard: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="5" rx="2" />
      <rect x="13" y="10" width="8" height="11" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
    </>
  ),
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  sparkles: (
    <>
      <path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7z" />
      <path d="m19 14 .8 2 .2.8.8.2 2 .8-2 .8-.8.2-.2.8-.8 2-.8-2-.2-.8-.8-.2-2-.8 2-.8.8-.2.2-.8z" />
    </>
  ),
  map: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" />
      <path d="M9 4v14" />
      <path d="M15 6v14" />
    </>
  ),
  mountain: (
    <>
      <path d="m3 20 6.5-10 3.5 5 2-3 6 8Z" />
      <path d="m10 10 1.2-2L12.5 10" />
    </>
  ),
  builder: (
    <>
      <path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L4 17v3h3l5.3-5.3" />
      <path d="m13 7 4 4" />
    </>
  ),
  gallery: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.3" />
      <path d="m21 16-4.5-4.5L9 19" />
    </>
  ),
  stars: (
    <>
      <path d="m12 3 2.7 5.4 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.3l6-.9z" />
    </>
  ),
  guide: (
    <>
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v16H7.5A2.5 2.5 0 0 0 5 21z" />
      <path d="M5 5.5V21" />
      <path d="M9 7h7" />
      <path d="M9 11h7" />
    </>
  ),
  contact: (
    <>
      <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4" />
      <path d="M8 3v4" />
      <path d="M3 10h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  inbox: (
    <>
      <path d="M4 6h16l1 7v5H3v-5z" />
      <path d="M3 13h5l2 3h4l2-3h5" />
    </>
  ),
  receipt: (
    <>
      <path d="M7 3h10v18l-2-1.5L13 21l-2-1.5L9 21l-2-1.5L5 21V5a2 2 0 0 1 2-2Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 11v2a2 2 0 0 0 2 2h2l4 4V5L7 9H5a2 2 0 0 0-2 2Z" />
      <path d="M15 8a5 5 0 0 1 0 8" />
      <path d="M17.5 5.5a8.5 8.5 0 0 1 0 13" />
    </>
  ),
  rocket: (
    <>
      <path d="M5 19c2.5-1 4-3 5-5l4-4c2-2 3-5 3-8-3 0-6 1-8 3l-4 4c-2 1-4 2.5-5 5Z" />
      <path d="M15 9h.01" />
      <path d="M5 19 3 21" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.25" />
      <path d="m21 16-5-5-7 7" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M9 10v10" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4" />
      <path d="m7 9 5-5 5 5" />
      <path d="M4 20h16" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19a6 6 0 0 1 12 0" />
      <circle cx="18" cy="9" r="2" />
      <path d="M16 19a4.5 4.5 0 0 1 5-4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="m19 12 2-1-1-3-2.2.3a6.9 6.9 0 0 0-1.4-1.4L16.7 4l-3-1-1 2a6.9 6.9 0 0 0-1.4 0l-1-2-3 1 .3 2.2a6.9 6.9 0 0 0-1.4 1.4L3 8l-1 3 2 .9a6.9 6.9 0 0 0 0 1.4l-2 1 1 3 2.2-.3a6.9 6.9 0 0 0 1.4 1.4L8 21l3 1 1-2a6.9 6.9 0 0 0 1.4 0l1 2 3-1-.3-2.2a6.9 6.9 0 0 0 1.4-1.4L21 16l1-3z" />
    </>
  ),
  language: (
    <>
      <path d="M4 5h8" />
      <path d="M8 3v2c0 4-2 7-4 9" />
      <path d="M4 10c1.5 0 4 1 6 3" />
      <path d="M14 7h7" />
      <path d="m18 5-3 13" />
      <path d="m14 14h8" />
    </>
  ),
  currency: (
    <>
      <path d="M12 3v18" />
      <path d="M16.5 7.5A4.5 4.5 0 0 0 12 5H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-2a4.5 4.5 0 0 1-4.5-2.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 5 3.5 8 7 10 3.5-2 7-5 7-10V6z" />
      <path d="m9.5 12 1.7 1.7 3.8-4.2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V8" />
      <path d="M10 20V4" />
      <path d="M16 20v-7" />
      <path d="M22 20V10" />
    </>
  ),
  check: <path d="m5 13 4 4L19 7" />,
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  bell: (
    <>
      <path d="M15 17H5l1.5-2V10a5.5 5.5 0 0 1 11 0v5L19 17Z" />
      <path d="M10 21a2 2 0 0 0 4 0" />
    </>
  ),
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  drag: (
    <>
      <circle cx="9" cy="7" r="1" />
      <circle cx="15" cy="7" r="1" />
      <circle cx="9" cy="12" r="1" />
      <circle cx="15" cy="12" r="1" />
      <circle cx="9" cy="17" r="1" />
      <circle cx="15" cy="17" r="1" />
    </>
  ),
}

function AdminIcon({
  name,
  className = 'h-5 w-5',
  strokeWidth = 1.8,
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] || paths.dashboard}
    </svg>
  )
}

export default AdminIcon
