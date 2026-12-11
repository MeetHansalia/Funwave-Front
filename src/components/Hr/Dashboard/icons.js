export const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="3"
      y="4"
      width="18"
      height="18"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M16 2v4M8 2v4M3 10h18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const TotalEmployeeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
    <path
      d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const NewEmployeeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
    <path
      d="M20 8v6M23 11h-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OnLeaveIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 17h14M7 17l2-6h6l2 6M12 11V6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 6h6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const JobApplicantsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="2"
      y="7"
      width="20"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OverTimeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 7v5l3 2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AnnouncementIllustration = () => (
  <svg
    width="132"
    height="118"
    viewBox="0 0 132 118"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M82 36 106 47 88 63Z"
      stroke="#eab308"
      strokeWidth="1.5"
      strokeLinejoin="round"
      opacity="0.8"
    />
    <path
      d="M112 12c-3 5-1 10 4 10 3 0 5-2 4-5-1-2-4-2-5 1-2 4 1 9 7 10"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.35"
    />
    <path
      d="M24 52 66 58 49 73 43 62Z"
      fill="var(--accent)"
      opacity="0.85"
    />
    <path d="M24 52 66 58 43 62Z" fill="var(--accent)" />
    <circle cx="96" cy="72" r="11" fill="#0f172a" />
    <circle cx="92" cy="73" r="8.5" fill="#f8fafc" />
    <path
      d="M88 63c5-4 14-3 18 3 2 3 2 9-1 12-3 3-7 2-8-1 1-4-1-8-5-9-3-1-5-2-4-5Z"
      fill="#0f172a"
    />
    <circle cx="97" cy="76" r="2.2" fill="#f59e0b" />
    <path
      d="M70 118c2-16 11-26 25-26 13 0 22 9 25 26Z"
      fill="var(--accent)"
    />
    <path
      d="M54 88c-2-3-5-2-4 2 2 5 6 11 11 14l8 14h12l-10-18c-5-4-12-8-17-12Z"
      fill="#f8fafc"
    />
  </svg>
);

export const StatSparkline = ({ id }) => {
  const gradId = `hr-spark-${id}`;
  return (
    <svg
      className="hr-dashboard-sparkline"
      viewBox="0 0 180 44"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M2 36 C 24 42, 42 20, 66 24 C 86 27, 98 34, 118 22 C 134 12, 148 26, 172 10 L 172 44 L 2 44 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M2 36 C 24 42, 42 20, 66 24 C 86 27, 98 34, 118 22 C 134 12, 148 26, 172 10"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="172" cy="10" r="5" fill="var(--accent)" opacity="0.28" />
      <circle cx="172" cy="10" r="2.6" fill="#ffffff" />
    </svg>
  );
};
