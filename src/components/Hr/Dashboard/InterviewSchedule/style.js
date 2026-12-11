export const interviewScheduleClassNames = {
  card: "hr-interview-card",
  header: "hr-interview-header",
  title: "hr-interview-title",
  actions: "hr-interview-actions",
  viewAllBtn: "hr-interview-view-all",
  periodSelect: "hr-interview-period",
  grid: "hr-interview-grid",
  item: "hr-interview-item",
  person: "hr-interview-person",
  avatar: "hr-interview-avatar",
  meta: "hr-interview-meta",
  name: "hr-interview-name",
  role: "hr-interview-role",
  badgeAccent: "hr-interview-badge is-accent",
  badgeGreen: "hr-interview-badge is-green",
  badgeAmber: "hr-interview-badge is-amber",
  badgeRed: "hr-interview-badge is-red",
};

export const interviewScheduleCss = `
.hr-interview-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.15rem 1.2rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-interview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hr-interview-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-interview-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.hr-interview-view-all {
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

.hr-interview-view-all:hover {
  opacity: 0.8;
}

.hr-interview-period {
  appearance: none;
  height: 32px;
  padding: 0 1.75rem 0 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: var(--card-muted);
  color: var(--foreground);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  background-image:
    linear-gradient(45deg, transparent 50%, var(--label) 50%),
    linear-gradient(135deg, var(--label) 50%, transparent 50%);
  background-position:
    calc(100% - 13px) calc(50% - 2px),
    calc(100% - 9px) calc(50% - 2px);
  background-size: 4px 4px, 4px 4px;
  background-repeat: no-repeat;
}

.hr-interview-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
}

.hr-interview-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  padding: 0.72rem 0.8rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card-muted) 45%, var(--card));
  min-width: 0;
  transition: border-color 0.15s ease;
}

.hr-interview-item:hover {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
}

.hr-interview-person {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.hr-interview-avatar {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 0.74rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--border));
}

.hr-interview-meta {
  min-width: 0;
}

.hr-interview-name {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hr-interview-role {
  margin: 0.14rem 0 0;
  font-size: 0.73rem;
  color: var(--label);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hr-interview-badge {
  padding: 0.34rem 0.65rem;
  border-radius: 7px;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

.hr-interview-badge.is-accent {
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
}

.hr-interview-badge.is-green {
  background: color-mix(in srgb, #22c55e 16%, var(--card-muted));
  color: #22c55e;
}

.hr-interview-badge.is-amber {
  background: color-mix(in srgb, #f97316 16%, var(--card-muted));
  color: #f97316;
}

.hr-interview-badge.is-red {
  background: color-mix(in srgb, #ef4444 16%, var(--card-muted));
  color: #ef4444;
}

@media (max-width: 720px) {
  .hr-interview-grid {
    grid-template-columns: 1fr;
  }
}
`;
