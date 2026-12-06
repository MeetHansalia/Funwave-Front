function IconShell({ children, width = 16, height = 16, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <IconShell width={18} height={18} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </IconShell>
  );
}

export function SunThemeIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v1.8M12 19.4v1.8M4.6 12H2.8M21.2 12h-1.8M5.7 5.7l1.3 1.3M17 17l1.3 1.3M5.7 18.3l1.3-1.3M17 7l1.3-1.3" />
    </IconShell>
  );
}

export function MoonThemeIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M19.5 14.2A7.5 7.5 0 1 1 9.8 4.5 6.2 6.2 0 0 0 19.5 14.2z" />
    </IconShell>
  );
}

export function SystemThemeIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
      <path d="M8 19.5h8" />
      <path d="M12 16.5v3" />
    </IconShell>
  );
}

export function LayoutSidebarIcon(props) {
  return (
    <IconShell width={34} height={24} viewBox="0 0 34 24" {...props}>
      <rect x="1" y="1" width="32" height="22" rx="3" />
      <rect x="1" y="1" width="10" height="22" rx="3" fill="currentColor" stroke="none" opacity="0.9" />
      <path d="M4.2 7h3.6M4.2 11h3.6M4.2 15h2.4" stroke="#fff" strokeWidth="1.4" />
      <path d="M15 7h14M15 11h10M15 15h12" />
    </IconShell>
  );
}

export function LayoutMiniIcon(props) {
  return (
    <IconShell width={34} height={24} viewBox="0 0 34 24" {...props}>
      <rect x="1" y="1" width="32" height="22" rx="3" />
      <rect x="1" y="1" width="6" height="22" rx="3" fill="currentColor" stroke="none" opacity="0.9" />
      <circle cx="4" cy="7" r="1.1" fill="#fff" stroke="none" />
      <circle cx="4" cy="12" r="1.1" fill="#fff" stroke="none" />
      <circle cx="4" cy="17" r="1.1" fill="#fff" stroke="none" />
      <path d="M11 7h18M11 12h14M11 17h16" />
    </IconShell>
  );
}

export function LayoutCompactIcon(props) {
  return (
    <IconShell width={34} height={24} viewBox="0 0 34 24" {...props}>
      <rect x="1" y="1" width="32" height="22" rx="3" />
      <rect x="1" y="1" width="8" height="22" rx="3" fill="currentColor" stroke="none" opacity="0.9" />
      <path d="M3.4 7h3.2M3.4 11h3.2M3.4 15h2.2" stroke="#fff" strokeWidth="1.4" />
      <path d="M13 7h16M13 12h12M13 17h14" />
    </IconShell>
  );
}

export function LayoutFloatingIcon(props) {
  return (
    <IconShell width={34} height={24} viewBox="0 0 34 24" {...props}>
      <rect x="1" y="1" width="32" height="22" rx="3" />
      <rect x="4" y="4" width="8" height="16" rx="2" fill="currentColor" stroke="none" opacity="0.9" />
      <path d="M6.2 8h3.6M6.2 12h3.6M6.2 16h2.4" stroke="#fff" strokeWidth="1.3" />
      <path d="M16 8h13M16 12h10M16 16h12" />
    </IconShell>
  );
}

export function LayoutTopnavIcon(props) {
  return (
    <IconShell width={34} height={24} viewBox="0 0 34 24" {...props}>
      <rect x="1" y="1" width="32" height="22" rx="3" />
      <rect x="1" y="1" width="32" height="6" rx="3" fill="currentColor" stroke="none" opacity="0.9" />
      <path d="M5 4h4M12 4h4M19 4h4" stroke="#fff" strokeWidth="1.4" />
      <path d="M6 12h22M6 17h16" />
    </IconShell>
  );
}

export function LayoutHybridIcon(props) {
  return (
    <IconShell width={34} height={24} viewBox="0 0 34 24" {...props}>
      <rect x="1" y="1" width="32" height="22" rx="3" />
      <rect x="1" y="1" width="32" height="6" rx="3" fill="currentColor" stroke="none" opacity="0.9" />
      <rect x="1" y="6" width="7" height="17" fill="currentColor" stroke="none" opacity="0.75" />
      <path d="M5 4h4M12 4h4M19 4h4" stroke="#fff" strokeWidth="1.3" />
      <circle cx="4.5" cy="11" r="1" fill="#fff" stroke="none" />
      <circle cx="4.5" cy="16" r="1" fill="#fff" stroke="none" />
      <path d="M12 11h16M12 16h12" />
    </IconShell>
  );
}

export function ContainerFluidIcon(props) {
  return (
    <IconShell width={28} height={28} {...props}>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <path d="M3 8V4h4" />
      <path d="M21 8V4h-4" />
      <path d="M3 16v4h4" />
      <path d="M21 16v4h-4" />
    </IconShell>
  );
}

export function ContainerBoxedIcon(props) {
  return (
    <IconShell width={28} height={28} {...props}>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <path d="M4 4h3v3" />
      <path d="M20 4h-3v3" />
      <path d="M4 20h3v-3" />
      <path d="M20 20h-3v-3" />
    </IconShell>
  );
}

export function DirectionLtrIcon(props) {
  return (
    <IconShell width={28} height={28} {...props}>
      <path d="M5 8h14" />
      <path d="M5 12h10" strokeWidth="2.4" />
      <path d="M5 16h14" />
    </IconShell>
  );
}

export function DirectionRtlIcon(props) {
  return (
    <IconShell width={28} height={28} {...props}>
      <path d="M5 8h14" />
      <path d="M9 12h10" strokeWidth="2.4" />
      <path d="M5 16h14" />
    </IconShell>
  );
}

export function DensityCompactIcon(props) {
  return (
    <IconShell width={22} height={22} {...props}>
      <rect x="5" y="5" width="14" height="3.2" rx="1.4" fill="currentColor" stroke="none" />
      <rect x="5" y="10.4" width="14" height="3.2" rx="1.4" fill="currentColor" stroke="none" />
      <rect x="5" y="15.8" width="14" height="3.2" rx="1.4" fill="currentColor" stroke="none" />
    </IconShell>
  );
}

export function DensityComfortableIcon(props) {
  return (
    <IconShell width={22} height={22} {...props}>
      <rect x="5" y="3.2" width="14" height="2.8" rx="1.3" fill="currentColor" stroke="none" />
      <rect x="5" y="8.1" width="14" height="2.8" rx="1.3" fill="currentColor" stroke="none" />
      <rect x="5" y="13" width="14" height="2.8" rx="1.3" fill="currentColor" stroke="none" />
      <rect x="5" y="17.9" width="14" height="2.8" rx="1.3" fill="currentColor" stroke="none" />
    </IconShell>
  );
}

export function DensitySpaciousIcon(props) {
  return (
    <IconShell width={22} height={22} {...props}>
      <rect x="5" y="5.5" width="14" height="3.2" rx="1.4" fill="currentColor" stroke="none" />
      <rect x="5" y="15.3" width="14" height="3.2" rx="1.4" fill="currentColor" stroke="none" />
    </IconShell>
  );
}

export const THEME_ICONS = {
  light: SunThemeIcon,
  dark: MoonThemeIcon,
  system: SystemThemeIcon,
};

export const DENSITY_ICONS = {
  compact: DensityCompactIcon,
  comfortable: DensityComfortableIcon,
  spacious: DensitySpaciousIcon,
};

export const LAYOUT_ICONS = {
  sidebar: LayoutSidebarIcon,
  mini: LayoutMiniIcon,
  compact: LayoutCompactIcon,
  floating: LayoutFloatingIcon,
  topnav: LayoutTopnavIcon,
  hybrid: LayoutHybridIcon,
};

export const CONTAINER_ICONS = {
  fluid: ContainerFluidIcon,
  boxed: ContainerBoxedIcon,
};

export const DIRECTION_ICONS = {
  ltr: DirectionLtrIcon,
  rtl: DirectionRtlIcon,
};
