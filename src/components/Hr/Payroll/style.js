export const hrPayrollClassNames = {
  content: "dash-content hr-payroll-page",
  header: "hr-pay-header",
  headerLeft: "hr-pay-header-left",
  heading: "hr-pay-heading",
  subtitle: "hr-pay-subtitle",
  runBtn: "hr-pay-run-btn",
  runBtnPlus: "hr-pay-run-btn-plus",
  statsGrid: "hr-pay-stats-grid",
  statCard: "hr-pay-stat-card",
  statTop: "hr-pay-stat-top",
  statLabel: "hr-pay-stat-label",
  trendUp: "hr-pay-trend is-up",
  trendDown: "hr-pay-trend is-down",
  statValue: "hr-pay-stat-value",
  toneAccent: "is-accent",
  toneGreen: "is-green",
  toneAmber: "is-amber",
  toneRose: "is-rose",
  tableCard: "hr-pay-table-card",
  tableHeader: "hr-pay-table-header",
  tableTitle: "hr-pay-table-title",
  tableActions: "hr-pay-table-actions",
  tabs: "hr-pay-tabs",
  tab: "hr-pay-tab",
  tabActive: "hr-pay-tab is-active",
  searchWrap: "hr-pay-search",
  searchIcon: "hr-pay-search-icon",
  searchInput: "hr-pay-search-input",
  downloadBtn: "hr-pay-download-btn",
  monthSelect: "hr-pay-month-select",
  tableWrap: "hr-pay-table-wrap",
  table: "hr-pay-table",
  thBtn: "hr-pay-th-btn",
  sortGlyph: "hr-pay-sort-glyph",
  person: "hr-pay-person",
  avatar: "hr-pay-avatar",
  name: "hr-pay-name",
  netPay: "hr-pay-net",
  dropdown: "hr-pay-dropdown",
  statusPaid: "hr-pay-status is-paid",
  statusPending: "hr-pay-status is-pending",
  statusProcessing: "hr-pay-status is-processing",
  statusFailed: "hr-pay-status is-failed",
  menu: "hr-pay-menu",
  menuItem: "hr-pay-menu-item",
  menuItemActive: "hr-pay-menu-item is-active",
  empty: "hr-pay-empty",
};

export const getTrendClassName = (direction, classNames) =>
  direction === "up" ? classNames.trendUp : classNames.trendDown;

export const getStatToneClassName = (tone, classNames) => {
  if (tone === "green") return classNames.toneGreen;
  if (tone === "amber") return classNames.toneAmber;
  if (tone === "rose") return classNames.toneRose;
  return classNames.toneAccent;
};

export const getStatusClassName = (status, classNames) => {
  if (status === "Paid") return classNames.statusPaid;
  if (status === "Processing") return classNames.statusProcessing;
  if (status === "Failed") return classNames.statusFailed;
  return classNames.statusPending;
};

export const hrPayrollCss = `
.hr-payroll-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.hr-pay-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.hr-pay-header-left {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hr-pay-heading {
  margin: 0;
  font-size: clamp(1.45rem, 2.2vw, 1.8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1.15;
}

.hr-pay-subtitle {
  margin: 0;
  font-size: 0.84rem;
  color: var(--label);
}

.hr-pay-run-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 40px;
  padding: 0 1.15rem;
  border: none;
  border-radius: 10px;
  background: var(--accent);
  color: #ffffff;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 30%, transparent);
  transition: background 0.15s ease, transform 0.15s ease;
}

.hr-pay-run-btn:hover {
  background: var(--accent-hover);
}

.hr-pay-run-btn:active {
  transform: translateY(1px);
}

.hr-pay-run-btn-plus {
  font-size: 1.05rem;
  line-height: 1;
}

.hr-pay-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.85rem;
}

.hr-pay-stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.05rem 1.1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.hr-pay-stat-card:hover {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  transform: translateY(-2px);
}

.hr-pay-stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.hr-pay-stat-label {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--label);
}

.hr-pay-trend {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.18rem 0.45rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
}

.hr-pay-trend.is-up {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.hr-pay-trend.is-down {
  background: color-mix(in srgb, #ef4444 16%, transparent);
  color: #ef4444;
}

.hr-pay-stat-value {
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 1.55rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
  color: var(--foreground);
}

.hr-pay-stat-card.is-accent .hr-pay-stat-value {
  color: var(--accent);
}

.hr-pay-stat-card.is-green .hr-pay-stat-value {
  color: #22c55e;
}

.hr-pay-stat-card.is-amber .hr-pay-stat-value {
  color: #f59e0b;
}

.hr-pay-stat-card.is-rose .hr-pay-stat-value {
  color: #fb7185;
}

.hr-pay-table-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.1rem 1.15rem 1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-pay-table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.hr-pay-table-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-pay-table-actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
}

.hr-pay-tabs {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  gap: 2px;
  flex-wrap: wrap;
}

.hr-pay-tab {
  height: 28px;
  padding: 0 0.75rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.hr-pay-tab:hover {
  color: var(--foreground);
}

.hr-pay-tab.is-active {
  background: var(--card);
  color: var(--foreground);
}

.hr-pay-search {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 220px;
  max-width: 100%;
}

.hr-pay-search-icon {
  position: absolute;
  left: 0.7rem;
  color: var(--label);
  display: grid;
  place-items: center;
  pointer-events: none;
}

.hr-pay-search-input {
  width: 100%;
  height: 36px;
  padding: 0 0.75rem 0 2rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  outline: none;
  transition: border-color 0.15s ease;
}

.hr-pay-search-input::placeholder {
  color: var(--label);
}

.hr-pay-search-input:focus {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-pay-download-btn {
  height: 36px;
  padding: 0 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.hr-pay-download-btn:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-pay-month-select {
  height: 36px;
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
}

.hr-pay-month-select:focus {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-pay-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.hr-pay-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 900px;
}

.hr-pay-table thead th {
  padding: 0.75rem 0.85rem;
  text-align: left;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--label);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.hr-pay-th-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 0;
  cursor: pointer;
}

.hr-pay-sort-glyph {
  font-size: 0.68rem;
  opacity: 0.75;
}

.hr-pay-table tbody td {
  padding: 0.85rem;
  font-size: 0.82rem;
  color: var(--foreground);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
  white-space: nowrap;
}

.hr-pay-table tbody tr:last-child td {
  border-bottom: none;
}

.hr-pay-table tbody tr:hover td {
  background: color-mix(in srgb, var(--card-muted) 45%, transparent);
}

.hr-pay-person {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.hr-pay-avatar {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 0.68rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
}

.hr-pay-name {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-pay-net {
  font-weight: 700;
  color: var(--foreground);
}

.hr-pay-dropdown {
  position: relative;
  display: inline-flex;
}

.hr-pay-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 28px;
  padding: 0 0.65rem;
  border: none;
  border-radius: 7px;
  font: inherit;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
}

.hr-pay-status.is-paid {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.hr-pay-status.is-pending {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: #f59e0b;
}

.hr-pay-status.is-processing {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.hr-pay-status.is-failed {
  background: color-mix(in srgb, #ef4444 16%, transparent);
  color: #ef4444;
}

.hr-pay-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 20;
  min-width: 124px;
  padding: 0.3rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
}

.hr-pay-menu-item {
  display: block;
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  color: var(--foreground);
  font: inherit;
  font-size: 0.76rem;
  font-weight: 500;
  padding: 0.45rem 0.55rem;
  border-radius: 6px;
  cursor: pointer;
}

.hr-pay-menu-item:hover,
.hr-pay-menu-item.is-active {
  background: var(--card-muted);
}

.hr-pay-empty {
  padding: 2rem 1rem !important;
  text-align: center;
  color: var(--label);
  font-size: 0.86rem;
}

@media (max-width: 1100px) {
  .hr-pay-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hr-pay-stats-grid {
    grid-template-columns: 1fr;
  }

  .hr-pay-search {
    width: 100%;
  }

  .hr-pay-stat-card:hover {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hr-pay-stat-card:hover {
    transform: none;
  }
}
`;
