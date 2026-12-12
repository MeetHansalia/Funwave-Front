export const departmentEmployeesClassNames = {
  page: "hr-dept-emp-page",
  header: "hr-dept-emp-header",
  titleBlock: "hr-dept-emp-title-block",
  heading: "hr-dept-emp-heading",
  metaRow: "hr-dept-emp-meta-row",
  copy: "hr-dept-emp-copy",
  tabs: "hr-dept-emp-tabs",
  tab: "hr-dept-emp-tab",
  tabActive: "hr-dept-emp-tab is-active",
  stats: "hr-dept-emp-stats",
  stat: "hr-dept-emp-stat",
  statValue: "hr-dept-emp-stat-value",
  statLabel: "hr-dept-emp-stat-label",
  present: "is-present",
  late: "is-late",
  absent: "is-absent",
  tableCard: "hr-dept-emp-table-card",
  tableWrap: "hr-dept-emp-table-wrap",
  table: "hr-dept-emp-table",
  person: "hr-dept-emp-person",
  avatar: "hr-dept-emp-avatar",
  name: "hr-dept-emp-name",
  email: "hr-dept-emp-email",
  roleAccent: "hr-dept-emp-role is-accent",
  roleAmber: "hr-dept-emp-role is-amber",
  roleNeutral: "hr-dept-emp-role is-neutral",
  statusPresent: "hr-dept-emp-status is-present",
  statusLate: "hr-dept-emp-status is-late",
  statusAbsent: "hr-dept-emp-status is-absent",
  statusSuspended: "hr-dept-emp-status is-suspended",
  empty: "hr-dept-emp-empty",
};

export const getRoleClassName = (tone, classNames) => {
  if (tone === "accent") return classNames.roleAccent;
  if (tone === "amber") return classNames.roleAmber;
  return classNames.roleNeutral;
};

export const getStatusClassName = (status, classNames) => {
  if (status === "Present") return classNames.statusPresent;
  if (status === "Late") return classNames.statusLate;
  if (status === "Suspended") return classNames.statusSuspended;
  return classNames.statusAbsent;
};

export const departmentEmployeesCss = `
.hr-dept-emp-page {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.hr-dept-emp-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.hr-dept-emp-title-block {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
}

.hr-dept-emp-heading {
  margin: 0;
  font-size: clamp(1.35rem, 2vw, 1.65rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
}

.hr-dept-emp-meta-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hr-dept-emp-copy {
  margin: 0;
  font-size: 0.84rem;
  color: var(--label);
}

.hr-dept-emp-tabs {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--card);
  gap: 2px;
  flex-wrap: wrap;
}

.hr-dept-emp-tab {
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

.hr-dept-emp-tab:hover {
  color: var(--foreground);
}

.hr-dept-emp-tab.is-active {
  background: var(--card-muted);
  color: var(--foreground);
}

.hr-dept-emp-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.hr-dept-emp-stat {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 84px;
  padding: 0.65rem 0.8rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--card);
}

.hr-dept-emp-stat-value {
  font-size: 1rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1;
}

.hr-dept-emp-stat-label {
  font-size: 0.7rem;
  color: var(--label);
  font-weight: 500;
}

.hr-dept-emp-stat.is-present .hr-dept-emp-stat-value {
  color: var(--accent);
}

.hr-dept-emp-stat.is-late .hr-dept-emp-stat-value {
  color: #f97316;
}

.hr-dept-emp-stat.is-absent .hr-dept-emp-stat-value {
  color: color-mix(in srgb, var(--label) 80%, var(--foreground));
}

.hr-dept-emp-table-card {
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--card);
  overflow: hidden;
}

.hr-dept-emp-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.hr-dept-emp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 680px;
}

.hr-dept-emp-table thead th {
  padding: 0.8rem 1rem;
  text-align: left;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--label);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.hr-dept-emp-table tbody td {
  padding: 0.78rem 1rem;
  font-size: 0.82rem;
  color: var(--foreground);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
  white-space: nowrap;
}

.hr-dept-emp-table tbody tr:last-child td {
  border-bottom: none;
}

.hr-dept-emp-table tbody tr:hover td {
  background: color-mix(in srgb, var(--card-muted) 45%, transparent);
}

.hr-dept-emp-person {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.hr-dept-emp-avatar {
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

.hr-dept-emp-name {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-dept-emp-email {
  margin: 0.1rem 0 0;
  font-size: 0.74rem;
  color: var(--label);
}

.hr-dept-emp-role {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.hr-dept-emp-role.is-accent {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.hr-dept-emp-role.is-amber {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: #f59e0b;
}

.hr-dept-emp-role.is-neutral {
  background: var(--card-muted);
  color: var(--foreground);
}

.hr-dept-emp-status {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.hr-dept-emp-status.is-present {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.hr-dept-emp-status.is-late {
  background: color-mix(in srgb, #f97316 16%, transparent);
  color: #f97316;
}

.hr-dept-emp-status.is-absent {
  background: color-mix(in srgb, var(--label) 18%, transparent);
  color: var(--label);
}

.hr-dept-emp-status.is-suspended {
  background: color-mix(in srgb, #f97316 16%, transparent);
  color: #f97316;
}

.hr-dept-emp-empty {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--label);
  font-size: 0.86rem;
}
`;
