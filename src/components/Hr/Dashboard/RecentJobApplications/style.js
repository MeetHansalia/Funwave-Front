export const recentJobsClassNames = {
  card: "hr-jobs-card",
  header: "hr-jobs-header",
  title: "hr-jobs-title",
  viewAllBtn: "hr-jobs-view-all",
  list: "hr-jobs-list",
  row: "hr-jobs-row",
  person: "hr-jobs-person",
  avatar: "hr-jobs-avatar",
  meta: "hr-jobs-meta",
  name: "hr-jobs-name",
  role: "hr-jobs-role",
  statusSelect: "hr-jobs-status",
  statusApproved: "hr-jobs-status is-approved",
  statusPending: "hr-jobs-status is-pending",
  statusRejected: "hr-jobs-status is-rejected",
};

export const recentJobsCss = `
.hr-jobs-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.15rem 1.2rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-jobs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.hr-jobs-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-jobs-view-all {
  border: none;
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.15s ease;
}

.hr-jobs-view-all:hover {
  opacity: 0.8;
}

.hr-jobs-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.hr-jobs-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.hr-jobs-person {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.hr-jobs-avatar {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 0.78rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--border));
}

.hr-jobs-meta {
  min-width: 0;
}

.hr-jobs-name {
  margin: 0;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hr-jobs-role {
  margin: 0.15rem 0 0;
  font-size: 0.75rem;
  color: var(--label);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hr-jobs-status {
  appearance: none;
  height: 32px;
  min-width: 96px;
  padding: 0 1.75rem 0 0.75rem;
  border-radius: 8px;
  font: inherit;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
  flex-shrink: 0;
  background-repeat: no-repeat;
  background-position:
    calc(100% - 13px) calc(50% - 2px),
    calc(100% - 9px) calc(50% - 2px);
  background-size: 4px 4px, 4px 4px;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.hr-jobs-status.is-approved {
  border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--border));
  background-color: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
  background-image:
    linear-gradient(45deg, transparent 50%, var(--accent) 50%),
    linear-gradient(135deg, var(--accent) 50%, transparent 50%);
}

.hr-jobs-status.is-pending {
  border: 1px solid var(--border);
  background-color: var(--card-muted);
  color: var(--foreground);
  background-image:
    linear-gradient(45deg, transparent 50%, var(--label) 50%),
    linear-gradient(135deg, var(--label) 50%, transparent 50%);
}

.hr-jobs-status.is-rejected {
  border: 1px solid color-mix(in srgb, #f97316 32%, var(--border));
  background-color: color-mix(in srgb, #f97316 14%, var(--card-muted));
  color: #f97316;
  background-image:
    linear-gradient(45deg, transparent 50%, #f97316 50%),
    linear-gradient(135deg, #f97316 50%, transparent 50%);
}

.hr-jobs-status:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}
`;
