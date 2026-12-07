export const notificationsDropdownStyles = {
  panel: {
    position: "absolute",
    top: "calc(100% + 0.65rem)",
    right: 0,
    width: "min(320px, calc(100vw - 1.5rem))",
    zIndex: 50,
    display: "flex",
    flexDirection: "column",
    borderRadius: "12px",
    boxShadow:
      "0 18px 40px -12px rgba(0, 0, 0, 0.55), 0 8px 16px -8px rgba(0, 0, 0, 0.35)",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    padding: "0.95rem 1rem 0.85rem",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.45rem",
    minWidth: 0,
  },
  title: {
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "var(--foreground)",
    letterSpacing: "-0.01em",
  },
  markAll: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.35rem",
    border: "none",
    background: "transparent",
    font: "inherit",
    fontSize: "0.75rem",
    fontWeight: 500,
    cursor: "pointer",
    padding: 0,
    whiteSpace: "nowrap",
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: "0.2rem 0",
    maxHeight: "22rem",
    overflowY: "auto",
  },
  itemBody: {
    display: "flex",
    flexDirection: "column",
    gap: "0.15rem",
    minWidth: 0,
    flex: 1,
  },
  itemTitle: {
    margin: 0,
    fontSize: "0.84rem",
    fontWeight: 650,
  },
  itemDetail: {
    margin: 0,
    fontSize: "0.74rem",
    lineHeight: 1.4,
  },
  itemTime: {
    margin: 0,
    fontSize: "0.7rem",
  },
  unreadDot: {
    width: "8px",
    height: "8px",
    borderRadius: "999px",
    background: "var(--accent)",
    flexShrink: 0,
    marginTop: "0.35rem",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.85rem 1rem",
  },
  viewAll: {
    border: "none",
    background: "transparent",
    color: "var(--accent)",
    font: "inherit",
    fontSize: "0.82rem",
    fontWeight: 600,
    cursor: "pointer",
    padding: 0,
  },
};

export const notificationsDropdownClassNames = {
  panel: "dash-notifications-panel",
  badge: "dash-notifications-badge",
  list: "dash-notifications-list",
  item: "dash-notifications-item",
  icon: "dash-notifications-icon",
  markAll: "dash-notifications-mark-all",
  viewAll: "dash-notifications-view-all",
  header: "dash-notifications-header",
  footer: "dash-notifications-footer",
  itemTitle: "dash-notifications-item-title",
  itemDetail: "dash-notifications-item-detail",
  itemTime: "dash-notifications-item-time",
};

export const notificationsDropdownCss = `
.dash-notifications-panel {
  background: #141414;
  border: 1px solid #222222;
}

.dash-notifications-header {
  border-bottom: 1px solid #222222;
}

.dash-notifications-footer {
  border-top: 1px solid #222222;
}

.dash-notifications-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 18%, #0b1220);
  color: color-mix(in srgb, var(--accent) 82%, #ffffff);
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
}

.dash-notifications-list {
  scrollbar-width: thin;
  scrollbar-color: #3a3a3a transparent;
}

.dash-notifications-list::-webkit-scrollbar {
  width: 3px;
}

.dash-notifications-list::-webkit-scrollbar-track {
  background: transparent;
  margin: 0.35rem 0;
}

.dash-notifications-list::-webkit-scrollbar-thumb {
  background: #3a3a3a;
  border-radius: 999px;
}

.dash-notifications-list::-webkit-scrollbar-thumb:hover {
  background: #4a4a4a;
}

.dash-notifications-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  width: 100%;
  padding: 0.8rem 1rem;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  font: inherit;
  transition: background 0.15s ease;
  cursor: pointer;
}

.dash-notifications-item:hover {
  background: #1c1c1c;
}

.dash-notifications-item.is-read {
  opacity: 0.78;
}

.dash-notifications-mark-all {
  color: #8b8b8b;
}

.dash-notifications-item-title {
  color: #f0f0f0;
}

.dash-notifications-item-detail {
  color: #8a8a8a;
}

.dash-notifications-item-time {
  color: #6e6e6e;
}

.dash-notifications-icon {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 1px solid transparent;
}

.dash-notifications-mark-all:hover,
.dash-notifications-view-all:hover {
  opacity: 0.85;
}

.dash-notifications-mark-all:focus-visible,
.dash-notifications-view-all:focus-visible,
.dash-notifications-item:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}

html[data-theme="light"] .dash-notifications-panel {
  background: #ffffff;
  border-color: #e4e7f0;
}

html[data-theme="light"] .dash-notifications-header,
html[data-theme="light"] .dash-notifications-footer {
  border-color: #e8eaf0;
}

html[data-theme="light"] .dash-notifications-badge {
  background: var(--accent-soft);
  color: var(--accent);
}

html[data-theme="light"] .dash-notifications-item:hover {
  background: #f5f6fa;
}

html[data-theme="light"] .dash-notifications-mark-all {
  color: #6b738a;
}

html[data-theme="light"] .dash-notifications-item-title {
  color: #1a1a1a;
}

html[data-theme="light"] .dash-notifications-item-detail {
  color: #5b647a;
}

html[data-theme="light"] .dash-notifications-item-time {
  color: #7a8296;
}

html[data-theme="light"] .dash-notifications-list {
  scrollbar-color: #cfd5e8 transparent;
}

html[data-theme="light"] .dash-notifications-list::-webkit-scrollbar-thumb {
  background: #cfd5e8;
}

html[data-theme="light"] .dash-notifications-list::-webkit-scrollbar-thumb:hover {
  background: #b8bfd0;
}
`;
