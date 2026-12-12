export const avatarMenuStyles = {
  wrap: {
    position: "relative",
    margin: "0 0 0 0.2rem",
  },
  menu: {
    position: "absolute",
    top: "calc(100% + 0.55rem)",
    right: 0,
    zIndex: 50,
    minWidth: "168px",
    padding: "0.35rem",
    borderRadius: "12px",
    border: "1px solid var(--border)",
    background: "var(--card)",
    boxShadow:
      "0 14px 32px -10px rgba(0, 0, 0, 0.5), 0 6px 14px -8px rgba(0, 0, 0, 0.3)",
  },
  signOutForm: {
    margin: 0,
  },
};

export const avatarMenuClassNames = {
  wrap: "dash-topbar-avatar-menu",
  trigger: "dash-topbar-avatar",
  menu: "dash-topbar-avatar-menu-panel",
  item: "dash-topbar-avatar-menu-item",
};

export const avatarMenuCss = `
.dash-topbar-avatar-menu-item {
  display: flex;
  align-items: center;
  width: 100%;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--foreground);
  font: inherit;
  font-size: 0.84rem;
  font-weight: 550;
  text-align: left;
  padding: 0.6rem 0.75rem;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.dash-topbar-avatar-menu-item:hover,
.dash-topbar-avatar-menu-item:focus-visible,
.dash-topbar-avatar-menu-item[data-active="true"] {
  background: color-mix(in srgb, var(--foreground) 10%, var(--card));
  color: var(--foreground);
  outline: none;
}

.dash-topbar-avatar-menu-item:active {
  background: color-mix(in srgb, var(--foreground) 14%, var(--card));
}

.dash-topbar-avatar[aria-expanded="true"] {
  filter: brightness(1.08);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 35%, transparent);
}
`;
