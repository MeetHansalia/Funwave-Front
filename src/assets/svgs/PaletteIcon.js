export default function PaletteIcon({ width = 18, height = 18, ...props }) {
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
        d="M12 3.5a8.5 8.5 0 00-.9 16.9c.7.1 1.1-.3 1.1-1v-1.2c0-.6.4-1.1.9-1.2a6.5 6.5 0 005.4-6.3A8.5 8.5 0 0012 3.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="11" r="1" fill="currentColor" />
      <circle cx="10" cy="7.5" r="1" fill="currentColor" />
      <circle cx="14" cy="7.5" r="1" fill="currentColor" />
      <circle cx="16.5" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}
