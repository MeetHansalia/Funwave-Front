const IconShell = ({ children, color = "currentColor" }) => {
  return (
    <svg
      width="18"
      height="18"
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

export const DollarIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10" />
      <path d="M15 9.5c0-1.1-1.3-2-3-2s-3 .9-3 2 1.3 2 3 2 3 .9 3 2-1.3 2-3 2-3-.9-3-2" />
    </IconShell>
  );
};

export const UsersIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="3.5" />
      <path d="M22 21v-2a3.5 3.5 0 0 0-2.5-3.35" />
      <path d="M16.5 3.7a3.5 3.5 0 0 1 0 6.6" />
    </IconShell>
  );
};

export const CartIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M6 6h15l-1.5 8.5H8.2L6 6z" />
      <path d="M6 6 5 3H2" />
      <circle
        cx="9"
        cy="20"
        r="1.35"
        fill={color || "currentColor"}
        stroke="none"
      />
      <circle
        cx="18"
        cy="20"
        r="1.35"
        fill={color || "currentColor"}
        stroke="none"
      />
    </IconShell>
  );
};

export const EyeIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </IconShell>
  );
};

export const TrendUpIcon = ({ color, className }) => {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color || "currentColor"}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 16l6-6 4 4 6-8" />
      <path d="M14 6h6v6" />
    </svg>
  );
};

export const TrendDownIcon = ({ color, className }) => {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color || "currentColor"}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8l6 6 4-4 6 8" />
      <path d="M14 18h6v-6" />
    </svg>
  );
};

export const STAT_ICONS = {
  dollar: DollarIcon,
  users: UsersIcon,
  cart: CartIcon,
  eye: EyeIcon,
};
