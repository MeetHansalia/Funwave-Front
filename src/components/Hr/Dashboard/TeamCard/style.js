export const teamClassNames = {
  card: "hr-team-card",
  header: "hr-team-header",
  title: "hr-team-title",
  viewAllBtn: "hr-team-view-all",
  list: "hr-team-list",
  row: "hr-team-row",
  meta: "hr-team-meta",
  name: "hr-team-name",
  members: "hr-team-members",
  count: "hr-team-count",
  avatarStack: "hr-team-avatars",
  avatar: "hr-team-avatar",
};

export const teamCss = `
.hr-team-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.15rem 1.2rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-team-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.hr-team-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-team-view-all {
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

.hr-team-view-all:hover {
  opacity: 0.8;
}

.hr-team-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.hr-team-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: transparent;
  transition: border-color 0.15s ease;
}

.hr-team-row:hover {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
}

.hr-team-meta {
  min-width: 0;
}

.hr-team-name {
  margin: 0;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hr-team-members {
  margin: 0.15rem 0 0;
  font-size: 0.75rem;
  color: var(--label);
}

.hr-team-count {
  color: var(--accent);
  font-weight: 600;
}

.hr-team-avatars {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  padding-left: 0.35rem;
}

.hr-team-avatar {
  width: 32px;
  height: 32px;
  margin-left: -10px;
  border-radius: 999px;
  border: 2px solid var(--card);
  display: grid;
  place-items: center;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
}

.hr-team-avatar:first-child {
  margin-left: 0;
}
`;
