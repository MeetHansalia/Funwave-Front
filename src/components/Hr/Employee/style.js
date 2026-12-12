export const hrEmployeeClassNames = {
  content: "dash-content hr-employee-page",
  headerRow: "hr-emp-header-row",
  titleBlock: "hr-emp-title-block",
  heading: "hr-emp-heading",
  copy: "hr-emp-copy",
  addBtn: "hr-emp-add-btn",
  tabs: "hr-emp-tabs",
  tab: "hr-emp-tab",
  tabActive: "hr-emp-tab is-active",
  toolbar: "hr-emp-toolbar",
  searchWrap: "hr-emp-search",
  searchIcon: "hr-emp-search-icon",
  searchInput: "hr-emp-search-input",
  toolbarActions: "hr-emp-toolbar-actions",
  toolBtn: "hr-emp-tool-btn",
  tableCard: "hr-emp-table-card",
  tableWrap: "hr-emp-table-wrap",
  table: "hr-emp-table",
  row: "hr-emp-row",
  thBtn: "hr-emp-th-btn",
  sortGlyph: "hr-emp-sort-glyph",
  person: "hr-emp-person",
  avatar: "hr-emp-avatar",
  name: "hr-emp-name",
  email: "hr-emp-email",
  roleAccent: "hr-emp-role is-accent",
  roleAmber: "hr-emp-role is-amber",
  roleNeutral: "hr-emp-role is-neutral",
  statusActive: "hr-emp-status is-active",
  statusLate: "hr-emp-status is-late",
  statusInactive: "hr-emp-status is-inactive",
  statusSuspended: "hr-emp-status is-suspended",
  lastActive: "hr-emp-last-active",
  rowActions: "hr-emp-row-actions",
  editBtn: "hr-emp-icon-btn",
  deleteBtn: "hr-emp-icon-btn is-danger",
  empty: "hr-emp-empty",
};

export const hrEmployeeCss = `
.hr-employee-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.hr-emp-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.hr-emp-title-block {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hr-emp-heading {
  margin: 0;
  font-size: clamp(1.4rem, 2vw, 1.7rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
}

.hr-emp-copy {
  margin: 0;
  font-size: 0.84rem;
  color: var(--label);
}

.hr-emp-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 38px;
  padding: 0 1.05rem;
  border: none;
  border-radius: 9px;
  background: var(--accent);
  color: #ffffff;
  font: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease;
}

.hr-emp-add-btn:hover {
  background: var(--accent-hover);
}

.hr-emp-add-btn:active {
  transform: translateY(1px);
}

.hr-emp-tabs {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  padding: 3px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--card);
  gap: 2px;
  flex-wrap: wrap;
}

.hr-emp-tab {
  height: 30px;
  padding: 0 0.8rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.hr-emp-tab:hover {
  color: var(--foreground);
}

.hr-emp-tab.is-active {
  background: var(--card-muted);
  color: var(--foreground);
}

.hr-emp-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hr-emp-search {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 280px;
  max-width: 100%;
}

.hr-emp-search-icon {
  position: absolute;
  left: 0.75rem;
  color: var(--label);
  display: inline-flex;
  pointer-events: none;
}

.hr-emp-search-input {
  width: 100%;
  height: 38px;
  padding: 0 0.85rem 0 2.2rem;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: 0.82rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.hr-emp-search-input::placeholder {
  color: var(--label);
}

.hr-emp-search-input:focus {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent);
}

.hr-emp-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.hr-emp-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 36px;
  padding: 0 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.hr-emp-tool-btn:hover {
  background: var(--card-muted);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
}

.hr-emp-table-card {
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--card);
  overflow: hidden;
}

.hr-emp-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.hr-emp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
}

.hr-emp-table thead th {
  padding: 0.8rem 1rem;
  text-align: left;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--label);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.hr-emp-th-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 0;
  cursor: pointer;
}

.hr-emp-sort-glyph {
  font-size: 0.7rem;
  opacity: 0.75;
}

.hr-emp-table tbody td {
  padding: 0.78rem 1rem;
  font-size: 0.82rem;
  color: var(--foreground);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
  white-space: nowrap;
}

.hr-emp-table tbody tr:last-child td {
  border-bottom: none;
}

.hr-emp-table tbody tr:hover td {
  background: color-mix(in srgb, var(--card-muted) 45%, transparent);
}

.hr-emp-person {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.hr-emp-avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 0.72rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
}

.hr-emp-name {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-emp-email {
  margin: 0.1rem 0 0;
  font-size: 0.74rem;
  color: var(--label);
}

.hr-emp-role {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.hr-emp-role.is-accent {
  background: var(--accent);
  color: #ffffff;
}

.hr-emp-role.is-amber {
  background: #d97706;
  color: #ffffff;
}

.hr-emp-role.is-neutral {
  background: var(--card-muted);
  color: var(--foreground);
  border: 1px solid var(--border);
}

.hr-emp-status {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.hr-emp-status.is-active {
  background: color-mix(in srgb, #22c55e 22%, var(--card-muted));
  color: #22c55e;
}

.hr-emp-status.is-late {
  background: color-mix(in srgb, #f97316 18%, var(--card-muted));
  color: #f97316;
}

.hr-emp-status.is-inactive {
  background: var(--card-muted);
  color: var(--label);
  border: 1px solid var(--border);
}

.hr-emp-status.is-suspended {
  background: color-mix(in srgb, #ef4444 18%, var(--card-muted));
  color: #ef4444;
}

.hr-emp-last-active {
  color: var(--label);
  font-size: 0.8rem;
}

.hr-emp-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.hr-emp-icon-btn {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--label);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.hr-emp-icon-btn:hover {
  background: var(--card-muted);
  color: var(--foreground);
}

.hr-emp-icon-btn.is-danger {
  color: #ef4444;
}

.hr-emp-icon-btn.is-danger:hover {
  background: color-mix(in srgb, #ef4444 14%, transparent);
  color: #ef4444;
}

.hr-emp-empty {
  text-align: center;
  color: var(--label);
  padding: 1.8rem 1rem !important;
}
.hr-emp-row {
  cursor: pointer;
}
`;
