export const employeesLeaveClassNames = {
  card: "hr-leave-card",
  header: "hr-leave-header",
  title: "hr-leave-title",
  searchWrap: "hr-leave-search",
  searchIcon: "hr-leave-search-icon",
  searchInput: "hr-leave-search-input",
  tableWrap: "hr-leave-table-wrap",
  table: "hr-leave-table",
  thBtn: "hr-leave-th-btn",
  sortGlyph: "hr-leave-sort-glyph",
  empty: "hr-leave-empty",
  dropdown: "hr-leave-dropdown",
  statusApproved: "hr-leave-status is-approved",
  statusPending: "hr-leave-status is-pending",
  statusRejected: "hr-leave-status is-rejected",
  menu: "hr-leave-menu",
  menuItem: "hr-leave-menu-item",
  menuItemActive: "hr-leave-menu-item is-active",
};

export const employeesLeaveCss = `
.hr-leave-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.15rem 1.2rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-leave-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hr-leave-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-leave-search {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 210px;
  max-width: 100%;
}

.hr-leave-search-icon {
  position: absolute;
  left: 0.7rem;
  color: var(--label);
  display: inline-flex;
  pointer-events: none;
}

.hr-leave-search-input {
  width: 100%;
  height: 36px;
  padding: 0 0.75rem 0 2.1rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card-muted) 75%, var(--card));
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.hr-leave-search-input::placeholder {
  color: var(--label);
}

.hr-leave-search-input:focus {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent);
}

.hr-leave-table-wrap {
  width: 100%;
  overflow: auto;
  max-height: 320px;
}

.hr-leave-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 560px;
}

.hr-leave-table thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--card-muted);
  color: var(--foreground);
  font-size: 0.78rem;
  font-weight: 600;
  text-align: left;
  padding: 0.72rem 0.85rem;
  white-space: nowrap;
}

.hr-leave-table thead th:first-child {
  border-radius: 8px 0 0 8px;
}

.hr-leave-table thead th:last-child {
  border-radius: 0 8px 8px 0;
}

.hr-leave-th-btn {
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

.hr-leave-sort-glyph {
  font-size: 0.7rem;
  color: var(--label);
}

.hr-leave-table tbody td {
  padding: 0.82rem 0.85rem;
  font-size: 0.82rem;
  color: var(--foreground);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.hr-leave-table tbody tr:last-child td {
  border-bottom: none;
}

.hr-leave-table tbody tr:hover td {
  background: color-mix(in srgb, var(--card-muted) 45%, transparent);
}

.hr-leave-empty {
  text-align: center;
  color: var(--label);
  padding: 1.5rem 0.85rem !important;
}

.hr-leave-dropdown {
  position: relative;
  display: inline-block;
}

.hr-leave-status {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  height: 32px;
  min-width: 102px;
  padding: 0 0.75rem;
  border-radius: 8px;
  font: inherit;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.hr-leave-status.is-approved {
  border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--border));
  background-color: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
}

.hr-leave-status.is-pending {
  border: 1px solid var(--border);
  background-color: var(--card-muted);
  color: var(--foreground);
}

.hr-leave-status.is-rejected {
  border: 1px solid color-mix(in srgb, #f97316 32%, var(--border));
  background-color: color-mix(in srgb, #f97316 14%, var(--card-muted));
  color: #f97316;
}

.hr-leave-status:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}

.hr-leave-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 30;
  min-width: 132px;
  padding: 0.35rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.32);
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.hr-leave-menu-item {
  width: 100%;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 500;
  text-align: left;
  padding: 0.5rem 0.7rem;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.hr-leave-menu-item:hover {
  background: var(--card-muted);
  color: var(--foreground);
}

.hr-leave-menu-item.is-active {
  background: color-mix(in srgb, var(--accent) 14%, var(--card-muted));
  color: var(--accent);
  font-weight: 600;
}
`;
