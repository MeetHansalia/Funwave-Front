const IconShell = ({ children, color = "currentColor" }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
};

export const CartIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M6 6h15l-1.5 8.5H8.2L6 6z" />
      <path d="M6 6 5 3H2" />
      <circle cx="9" cy="20" r="1.2" fill={color || "currentColor"} stroke="none" />
      <circle cx="18" cy="20" r="1.2" fill={color || "currentColor"} stroke="none" />
    </IconShell>
  );
};

export const UserIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
    </IconShell>
  );
};

export const StarIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="m12 3.5 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.9 7.2 18.4l.9-5.4L4.2 9.2l5.4-.8L12 3.5z" />
    </IconShell>
  );
};

export const CardIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <rect x="3" y="6" width="18" height="12" rx="2.2" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
    </IconShell>
  );
};

export const SupportIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M7 9.5a5 5 0 0 1 10 0v2a5 5 0 0 1-1.2 3.3L14.5 17H9.5L8.2 14.8A5 5 0 0 1 7 11.5v-2z" />
      <path d="M10 17.5V19a2 2 0 0 0 4 0v-1.5" />
    </IconShell>
  );
};

export const ACTIVITY_ICONS = {
  cart: CartIcon,
  user: UserIcon,
  star: StarIcon,
  card: CardIcon,
  support: SupportIcon,
};
