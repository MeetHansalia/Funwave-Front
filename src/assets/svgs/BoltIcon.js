export default function BoltIcon({ width = 18, height = 18, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      aria-hidden="true"
      {...props}
    >
      <path
        fill="currentColor"
        d="M13 2L4.5 13.5h6L9 22l10-12.5h-6L13 2z"
      />
    </svg>
  );
}
