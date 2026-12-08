export const recentActivityStyles = {
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "1rem",
    marginBottom: "0.85rem",
  },
  titleBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "0.2rem",
    minWidth: 0,
  },
  title: {
    margin: 0,
    fontSize: "1.05rem",
    fontWeight: 700,
    color: "var(--foreground)",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.75rem",
    color: "var(--label)",
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "0.15rem",
    flex: 1,
    justifyContent: "space-between",
  },
  itemBody: {
    display: "flex",
    flexDirection: "column",
    gap: "0.18rem",
    minWidth: 0,
  },
  itemTitle: {
    margin: 0,
    fontSize: "0.84rem",
    fontWeight: 650,
    color: "var(--foreground)",
  },
  itemDetail: {
    margin: 0,
    fontSize: "0.74rem",
    color: "var(--label)",
    lineHeight: 1.4,
  },
  itemTime: {
    margin: 0,
    fontSize: "0.7rem",
    color: "var(--label)",
    opacity: 0.85,
  },
};

export const recentActivityClassNames = {
  card: "od-recent-activity",
  link: "od-recent-link",
  item: "od-activity-item",
  icon: "od-activity-icon",
};

export const recentActivityCss = `
.od-recent-activity {
  display: flex;
  flex-direction: column;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.15rem 1.2rem 0.9rem;
  min-width: 0;
  height: 100%;
  opacity: 0;
  translate: 0 14px;
  animation: odFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-recent-activity.is-entered {
  animation: none;
  opacity: 1;
  translate: 0 0;
}

.od-recent-activity:hover {
  border-color: color-mix(in srgb, var(--accent) 18%, var(--border));
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.22),
    0 2px 4px -2px rgba(0, 0, 0, 0.18);
}

.od-recent-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.od-recent-link:hover {
  color: var(--accent-hover);
}

.od-recent-link svg {
  width: 14px;
  height: 14px;
}

.od-activity-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.65rem 0.35rem;
  border-radius: 10px;
  transition: background 0.2s ease, transform 0.2s ease;
}

.od-activity-item:hover {
  background: var(--card-muted);
  transform: translateX(2px);
}

.od-activity-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 1px solid transparent;
}

@media (prefers-reduced-motion: reduce) {
  .od-recent-activity {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
  }

  .od-activity-item:hover {
    transform: none;
  }
}
`;
