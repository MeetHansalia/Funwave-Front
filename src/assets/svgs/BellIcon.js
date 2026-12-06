export default function BellIcon({ width = 18, height = 18, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M15.5 17.5H8.5M18 17.5H6l1.2-1.4A2 2 0 007.8 14.7V11a4.2 4.2 0 014.2-4.2h0A4.2 4.2 0 0116.2 11v3.7a2 2 0 00.6 1.4L18 17.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.8V5.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
