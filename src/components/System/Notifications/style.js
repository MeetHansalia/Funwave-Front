export const notificationsStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  heading: {
    margin: 0,
    fontSize: "clamp(1.35rem, 2vw, 1.65rem)",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    color: "var(--foreground)",
  },
  copy: {
    margin: "0.25rem 0 0",
    color: "var(--label)",
    maxWidth: "52ch",
    lineHeight: 1.45,
    fontSize: "0.84rem",
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  filters: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.35rem",
    padding: "0.2rem",
    borderRadius: "10px",
    background: "var(--card)",
    border: "1px solid var(--border)",
  },
  markAll: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.35rem",
    border: "none",
    background: "transparent",
    color: "var(--label)",
    font: "inherit",
    fontSize: "0.78rem",
    fontWeight: 500,
    cursor: "pointer",
    padding: "0.35rem 0.5rem",
  },
  panel: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    overflow: "hidden",
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  itemBody: {
    display: "flex",
    flexDirection: "column",
    gap: "0.18rem",
    minWidth: 0,
    flex: 1,
  },
  itemTitle: {
    margin: 0,
    fontSize: "0.9rem",
    fontWeight: 650,
    color: "var(--foreground)",
  },
  itemDetail: {
    margin: 0,
    fontSize: "0.8rem",
    color: "var(--label)",
    lineHeight: 1.45,
  },
  itemTime: {
    margin: 0,
    fontSize: "0.72rem",
    color: "var(--label)",
    opacity: 0.85,
  },
  unreadDot: {
    width: "8px",
    height: "8px",
    borderRadius: "999px",
    background: "var(--accent)",
    flexShrink: 0,
    marginTop: "0.4rem",
  },
  empty: {
    margin: 0,
    padding: "2.5rem 1.25rem",
    textAlign: "center",
    color: "var(--label)",
    fontSize: "0.88rem",
  },
};

export const notificationsClassNames = {
  content: "dash-content notifications-page",
  filterBtn: "notifications-filter-btn",
  markAll: "notifications-mark-all",
  item: "notifications-item",
  icon: "notifications-icon",
};

export const notificationsCss = `
.notifications-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.notifications-filter-btn {
  border: none;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.notifications-filter-btn.is-active {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.notifications-filter-btn:hover:not(.is-active) {
  color: var(--foreground);
  background: var(--card-muted);
}

.notifications-mark-all:hover {
  color: var(--foreground);
}

.notifications-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  width: 100%;
  padding: 1rem 1.1rem;
  border: none;
  border-bottom: 1px solid var(--border);
  background: transparent;
  color: inherit;
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition: background 0.15s ease;
}

.notifications-item:last-child {
  border-bottom: none;
}

.notifications-item:hover {
  background: var(--card-muted);
}

.notifications-item.is-read {
  opacity: 0.78;
}

.notifications-icon {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 1px solid transparent;
}

.notifications-filter-btn:focus-visible,
.notifications-mark-all:focus-visible,
.notifications-item:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}
`;
