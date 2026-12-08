export const recentOrdersStyles = {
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
  tableWrap: {
    width: "100%",
    overflowX: "auto",
    flex: 1,
  },
  customer: {
    display: "flex",
    alignItems: "center",
    gap: "0.7rem",
    minWidth: 0,
  },
  customerCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "0.1rem",
    minWidth: 0,
  },
  customerName: {
    margin: 0,
    fontSize: "0.84rem",
    fontWeight: 600,
    color: "var(--foreground)",
    whiteSpace: "nowrap",
  },
  customerEmail: {
    margin: 0,
    fontSize: "0.72rem",
    color: "var(--label)",
    whiteSpace: "nowrap",
  },
};

export const recentOrdersClassNames = {
  card: "od-recent-orders",
  link: "od-recent-link",
  table: "od-orders-table",
  avatar: "od-order-avatar",
  badge: "od-order-badge",
  amount: "od-order-amount",
};

export const recentOrdersCss = `
.od-recent-orders {
  display: flex;
  flex-direction: column;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.15rem 1.2rem 0.85rem;
  min-width: 0;
  height: 100%;
  opacity: 0;
  translate: 0 14px;
  animation: odFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.42s forwards;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-recent-orders.is-entered {
  animation: none;
  opacity: 1;
  translate: 0 0;
}

.od-recent-orders:hover {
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

.od-orders-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 620px;
}

.od-orders-table th {
  text-align: left;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--label);
  padding: 0.55rem 0.65rem;
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.od-orders-table td {
  padding: 0.8rem 0.65rem;
  border-bottom: 1px solid color-mix(in srgb, var(--border) 80%, transparent);
  font-size: 0.82rem;
  color: var(--foreground);
  vertical-align: middle;
}

.od-orders-table tr:last-child td {
  border-bottom: 0;
}

.od-orders-table tbody tr {
  transition: background 0.2s ease;
}

.od-orders-table tbody tr:hover {
  background: color-mix(in srgb, var(--card-muted) 70%, transparent);
}

.od-order-avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-size: 0.7rem;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.od-order-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 650;
  white-space: nowrap;
}

.od-order-amount {
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .od-recent-orders {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
  }
}
`;
