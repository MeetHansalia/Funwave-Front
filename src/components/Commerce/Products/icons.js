const IconShell = ({ children, size = 16, color = "currentColor" }) => {
  return (
    <svg
      width={size}
      height={size}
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

export const LayoutIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M3.5 9.5h17" />
      <path d="M10 9.5V20" />
    </IconShell>
  );
};

export const UsersIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M21.5 18.5a4 4 0 0 0-5-3.7" />
    </IconShell>
  );
};

export const ShieldIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M12 3 5 6v5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3z" />
    </IconShell>
  );
};

export const ChartIcon = ({ color }) => {
  return (
    <IconShell color={color}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M7 14l4-4 3 3 5-6" />
    </IconShell>
  );
};

export const PlusIcon = () => {
  return (
    <IconShell size={15}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </IconShell>
  );
};

export const SearchIcon = () => {
  return (
    <IconShell size={15}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16.2 16.2 20 20" />
    </IconShell>
  );
};

export const ColumnsIcon = () => {
  return (
    <IconShell size={15}>
      <rect x="4" y="4" width="6" height="16" rx="1.5" />
      <rect x="14" y="4" width="6" height="16" rx="1.5" />
    </IconShell>
  );
};

export const ViewsIcon = () => {
  return (
    <IconShell size={15}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </IconShell>
  );
};

export const ExportIcon = () => {
  return (
    <IconShell size={15}>
      <path d="M12 4v10" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 18h14" />
    </IconShell>
  );
};

export const MoreIcon = () => {
  return (
    <IconShell size={16}>
      <circle cx="6" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </IconShell>
  );
};

export const ChevronIcon = ({ direction = "right" }) => {
  return (
    <IconShell size={14}>
      {direction === "left" ? (
        <path d="m14 6-6 6 6 6" />
      ) : (
        <path d="m10 6 6 6-6 6" />
      )}
    </IconShell>
  );
};

export const PRODUCT_ICONS = {
  layout: LayoutIcon,
  users: UsersIcon,
  shield: ShieldIcon,
  chart: ChartIcon,
};
