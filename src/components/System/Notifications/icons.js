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

export const CardIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <rect x="3" y="6" width="18" height="12" rx="2.2" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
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

export const TruckIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M3 7h11v10H3z" />
      <path d="M14 10h4l3 3v4h-7v-7z" />
      <circle cx="7" cy="18.5" r="1.5" />
      <circle cx="17" cy="18.5" r="1.5" />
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

export const DoubleCheckIcon = () => {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12.5 6 16l7-8" />
      <path d="M8.5 16.5 12 20l9.5-11" />
    </svg>
  );
};

export const NOTIFICATION_ICONS = {
  cart: CartIcon,
  card: CardIcon,
  star: StarIcon,
  truck: TruckIcon,
  user: UserIcon,
};
