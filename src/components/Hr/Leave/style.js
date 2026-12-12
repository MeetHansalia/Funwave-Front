export const hrLeaveClassNames = {
  content: "dash-content hr-leave-page",
  header: "hr-leave-header",
  headerLeft: "hr-leave-header-left",
  heading: "hr-leave-heading",
  addBtn: "hr-leave-add-btn",
  addBtnPlus: "hr-leave-add-btn-plus",
  statsGrid: "hr-leave-stats-grid",
  statCard: "hr-leave-stat-card",
  statBody: "hr-leave-stat-body",
  statValueRow: "hr-leave-stat-value-row",
  statValue: "hr-leave-stat-value",
  statTotal: "hr-leave-stat-total",
  statLabel: "hr-leave-stat-label",
  statLabelAccent: "hr-leave-stat-label is-accent",
  statLabelRose: "hr-leave-stat-label is-rose",
  statLabelCyan: "hr-leave-stat-label is-cyan",
  statLabelAmber: "hr-leave-stat-label is-amber",
  ringWrap: "hr-leave-ring-wrap",
  ringSvg: "hr-leave-ring-svg",
  ringTrack: "hr-leave-ring-track",
  ringProgress: "hr-leave-ring-progress",
  ringAccent: "hr-leave-ring-progress is-accent",
  ringRose: "hr-leave-ring-progress is-rose",
  ringCyan: "hr-leave-ring-progress is-cyan",
  ringAmber: "hr-leave-ring-progress is-amber",
  ringValue: "hr-leave-ring-value",
  tableCard: "hr-leave-table-card",
  tableHeader: "hr-leave-table-header",
  tableTitle: "hr-leave-table-title",
  tableActions: "hr-leave-table-actions",
  searchWrap: "hr-leave-search",
  searchIcon: "hr-leave-search-icon",
  searchInput: "hr-leave-search-input",
  downloadBtn: "hr-leave-download-btn",
  yearSelect: "hr-leave-year-select",
  tableWrap: "hr-leave-table-wrap",
  table: "hr-leave-table",
  thBtn: "hr-leave-th-btn",
  sortGlyph: "hr-leave-sort-glyph",
  person: "hr-leave-person",
  avatar: "hr-leave-avatar",
  name: "hr-leave-name",
  leaveGreen: "hr-leave-type is-green",
  leaveAmber: "hr-leave-type is-amber",
  leaveCyan: "hr-leave-type is-cyan",
  leaveMuted: "hr-leave-type is-muted",
  dropdown: "hr-leave-dropdown",
  statusNew: "hr-leave-status is-new",
  statusApproved: "hr-leave-status is-approved",
  statusPending: "hr-leave-status is-pending",
  statusRejected: "hr-leave-status is-rejected",
  menu: "hr-leave-menu",
  menuItem: "hr-leave-menu-item",
  menuItemActive: "hr-leave-menu-item is-active",
  empty: "hr-leave-empty",
};

export const getStatLabelClassName = (tone, classNames) => {
  if (tone === "rose") return classNames.statLabelRose;
  if (tone === "cyan") return classNames.statLabelCyan;
  if (tone === "amber") return classNames.statLabelAmber;
  return classNames.statLabelAccent;
};

export const getRingClassName = (tone, classNames) => {
  if (tone === "rose") return classNames.ringRose;
  if (tone === "cyan") return classNames.ringCyan;
  if (tone === "amber") return classNames.ringAmber;
  return classNames.ringAccent;
};

export const getLeaveTypeClassName = (tone, classNames) => {
  if (tone === "amber") return classNames.leaveAmber;
  if (tone === "cyan") return classNames.leaveCyan;
  if (tone === "muted") return classNames.leaveMuted;
  return classNames.leaveGreen;
};

export const getStatusClassName = (status, classNames) => {
  if (status === "New") return classNames.statusNew;
  if (status === "Approved") return classNames.statusApproved;
  if (status === "Rejected") return classNames.statusRejected;
  return classNames.statusPending;
};

export const getRingStyle = (percent) => {
  const value = Math.min(Math.max(percent, 0), 100);
  return {
    strokeDasharray: `${value} 100`,
  };
};

export const hrLeaveCss = `
.hr-leave-page {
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

.hr-leave-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.hr-leave-header-left {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.hr-leave-heading {
  margin: 0;
  font-size: clamp(1.45rem, 2.2vw, 1.8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1.15;
}

.hr-leave-add-btn {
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

.hr-leave-add-btn:hover {
  background: var(--accent-hover);
}

.hr-leave-add-btn:active {
  transform: translateY(1px);
}

.hr-leave-add-btn-plus {
  font-size: 1.05rem;
  line-height: 1;
}

.hr-leave-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.85rem;
}

.hr-leave-stat-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 1rem 1.05rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-leave-stat-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.hr-leave-stat-value-row {
  display: flex;
  align-items: baseline;
  gap: 0.3rem;
  flex-wrap: wrap;
}

.hr-leave-stat-value {
  font-size: clamp(1.2rem, 2vw, 1.45rem);
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.02em;
  line-height: 1;
}

.hr-leave-stat-total {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--label);
}

.hr-leave-stat-label {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
}

.hr-leave-stat-label.is-accent {
  color: var(--accent);
}

.hr-leave-stat-label.is-rose {
  color: #fb7185;
}

.hr-leave-stat-label.is-cyan {
  color: #38bdf8;
}

.hr-leave-stat-label.is-amber {
  color: #f59e0b;
}

.hr-leave-ring-wrap {
  position: relative;
  width: 58px;
  height: 58px;
  flex-shrink: 0;
}

.hr-leave-ring-svg {
  width: 100%;
  height: 100%;
  display: block;
  transform: rotate(-90deg);
}

.hr-leave-ring-track {
  fill: none;
  stroke: color-mix(in srgb, var(--border) 80%, transparent);
  stroke-width: 7;
}

.hr-leave-ring-progress {
  fill: none;
  stroke-width: 7;
  stroke-linecap: round;
  transition: stroke-dasharray 0.4s ease;
}

.hr-leave-ring-progress.is-accent {
  stroke: var(--accent);
}

.hr-leave-ring-progress.is-rose {
  stroke: #fb7185;
}

.hr-leave-ring-progress.is-cyan {
  stroke: #38bdf8;
}

.hr-leave-ring-progress.is-amber {
  stroke: #f59e0b;
}

.hr-leave-ring-value {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--foreground);
}

.hr-leave-table-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.1rem 1.15rem 1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-leave-table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.hr-leave-table-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-leave-table-actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
}

.hr-leave-search {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 200px;
  max-width: 100%;
}

.hr-leave-search-icon {
  position: absolute;
  left: 0.7rem;
  color: var(--label);
  display: grid;
  place-items: center;
  pointer-events: none;
}

.hr-leave-search-input {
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

.hr-leave-search-input::placeholder {
  color: var(--label);
}

.hr-leave-search-input:focus {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-leave-download-btn {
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

.hr-leave-download-btn:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-leave-year-select {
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

.hr-leave-year-select:focus {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-leave-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.hr-leave-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 860px;
}

.hr-leave-table thead th {
  padding: 0.75rem 0.85rem;
  text-align: left;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--label);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.hr-leave-th-btn {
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

.hr-leave-sort-glyph {
  font-size: 0.68rem;
  opacity: 0.75;
}

.hr-leave-table tbody td {
  padding: 0.85rem;
  font-size: 0.82rem;
  color: var(--foreground);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
  white-space: nowrap;
}

.hr-leave-table tbody tr:last-child td {
  border-bottom: none;
}

.hr-leave-table tbody tr:hover td {
  background: color-mix(in srgb, var(--card-muted) 45%, transparent);
}

.hr-leave-person {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.hr-leave-avatar {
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

.hr-leave-name {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-leave-type {
  font-size: 0.8rem;
  font-weight: 600;
}

.hr-leave-type.is-green {
  color: #22c55e;
}

.hr-leave-type.is-amber {
  color: #f59e0b;
}

.hr-leave-type.is-cyan {
  color: #38bdf8;
}

.hr-leave-type.is-muted {
  color: var(--label);
}

.hr-leave-dropdown {
  position: relative;
  display: inline-flex;
}

.hr-leave-status {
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

.hr-leave-status.is-new {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.hr-leave-status.is-approved {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.hr-leave-status.is-pending {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: #f59e0b;
}

.hr-leave-status.is-rejected {
  background: color-mix(in srgb, #ef4444 16%, transparent);
  color: #ef4444;
}

.hr-leave-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 20;
  min-width: 120px;
  padding: 0.3rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
}

.hr-leave-menu-item {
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

.hr-leave-menu-item:hover,
.hr-leave-menu-item.is-active {
  background: var(--card-muted);
}

.hr-leave-empty {
  padding: 2rem 1rem !important;
  text-align: center;
  color: var(--label);
  font-size: 0.86rem;
}

@media (max-width: 1100px) {
  .hr-leave-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hr-leave-stats-grid {
    grid-template-columns: 1fr;
  }

  .hr-leave-search {
    width: 100%;
  }
}
`;
