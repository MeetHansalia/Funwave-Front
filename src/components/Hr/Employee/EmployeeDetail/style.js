export const employeeDetailClassNames = {
  content: "dash-content hr-emp-detail-page",
  headerRow: "hr-emp-detail-header",
  titleBlock: "hr-emp-detail-title-block",
  heading: "hr-emp-detail-heading",
  email: "hr-emp-detail-email",
  actions: "hr-emp-detail-actions",
  editBtn: "hr-emp-detail-edit-btn",
  deleteBtn: "hr-emp-detail-delete-btn",
  grid: "hr-emp-detail-grid",
  card: "hr-emp-detail-card",
  cardHeader: "hr-emp-detail-card-header",
  cardTitleRow: "hr-emp-detail-card-title-row",
  cardIcon: "hr-emp-detail-card-icon",
  cardTitle: "hr-emp-detail-card-title",
  cardSubtitle: "hr-emp-detail-card-subtitle",
  profileTop: "hr-emp-detail-profile-top",
  avatar: "hr-emp-detail-avatar",
  profileMeta: "hr-emp-detail-profile-meta",
  profileName: "hr-emp-detail-profile-name",
  profileEmail: "hr-emp-detail-profile-email",
  roleBadge: "hr-emp-detail-role",
  roleAccent: "hr-emp-detail-role is-accent",
  roleAmber: "hr-emp-detail-role is-amber",
  roleNeutral: "hr-emp-detail-role is-neutral",
  divider: "hr-emp-detail-divider",
  infoList: "hr-emp-detail-info-list",
  infoRow: "hr-emp-detail-info-row",
  infoLabel: "hr-emp-detail-info-label",
  infoValue: "hr-emp-detail-info-value",
  statusPresent: "hr-emp-detail-status is-present",
  statusLate: "hr-emp-detail-status is-late",
  statusAbsent: "hr-emp-detail-status is-absent",
  statusSuspended: "hr-emp-detail-status is-suspended",
  permissionsGrid: "hr-emp-detail-perms-grid",
  permissionPill: "hr-emp-detail-perm",
  permissionGranted: "hr-emp-detail-perm is-granted",
};

export const employeeDetailCss = `
.hr-emp-detail-page {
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

.hr-emp-detail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.hr-emp-detail-title-block {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hr-emp-detail-heading {
  margin: 0;
  font-size: clamp(1.4rem, 2vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
}

.hr-emp-detail-email {
  margin: 0;
  font-size: 0.84rem;
  color: var(--label);
}

.hr-emp-detail-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.hr-emp-detail-edit-btn,
.hr-emp-detail-delete-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 36px;
  padding: 0 0.9rem;
  border-radius: 8px;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.hr-emp-detail-edit-btn {
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
}

.hr-emp-detail-edit-btn:hover {
  border-color: color-mix(in srgb, var(--foreground) 25%, var(--border));
}

.hr-emp-detail-delete-btn {
  border: 1px solid transparent;
  background: #dc2626;
  color: #ffffff;
}

.hr-emp-detail-delete-btn:hover {
  background: #b91c1c;
}

.hr-emp-detail-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

@media (max-width: 1080px) {
  .hr-emp-detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .hr-emp-detail-grid {
    grid-template-columns: 1fr;
  }
}

.hr-emp-detail-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.15rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.hr-emp-detail-card-header {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hr-emp-detail-card-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.hr-emp-detail-card-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--label);
}

.hr-emp-detail-card-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-emp-detail-card-subtitle {
  margin: 0;
  font-size: 0.8rem;
  color: var(--label);
}

.hr-emp-detail-profile-top {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.hr-emp-detail-avatar {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 700;
  color: #f472b6;
  background: color-mix(in srgb, #ec4899 16%, transparent);
  flex-shrink: 0;
}

.hr-emp-detail-profile-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  min-width: 0;
}

.hr-emp-detail-profile-name {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-emp-detail-profile-email {
  margin: 0;
  font-size: 0.78rem;
  color: var(--label);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.hr-emp-detail-role {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  margin-top: 0.25rem;
}

.hr-emp-detail-role.is-accent {
  background: #ec4899;
  color: #ffffff;
}

.hr-emp-detail-role.is-amber {
  background: #d97706;
  color: #ffffff;
}

.hr-emp-detail-role.is-neutral {
  background: color-mix(in srgb, var(--foreground) 12%, transparent);
  color: var(--foreground);
}

.hr-emp-detail-divider {
  height: 1px;
  background: var(--border);
  width: 100%;
}

.hr-emp-detail-info-list {
  display: flex;
  flex-direction: column;
}

.hr-emp-detail-info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border);
}

.hr-emp-detail-info-row:first-child {
  padding-top: 0.15rem;
}

.hr-emp-detail-info-row:last-child {
  padding-bottom: 0.15rem;
  border-bottom: 0;
}

.hr-emp-detail-info-label {
  font-size: 0.82rem;
  color: var(--label);
}

.hr-emp-detail-info-value {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--foreground);
}

.hr-emp-detail-status {
  display: inline-flex;
  align-items: center;
  padding: 0.18rem 0.65rem;
  border-radius: 6px;
  font-size: 0.74rem;
  font-weight: 600;
}

.hr-emp-detail-status.is-present {
  background: #22c55e;
  color: #052e16;
}

.hr-emp-detail-status.is-late {
  background: color-mix(in srgb, #f97316 20%, transparent);
  color: #fb923c;
}

.hr-emp-detail-status.is-absent {
  background: color-mix(in srgb, #94a3b8 20%, transparent);
  color: #cbd5e1;
}

.hr-emp-detail-status.is-suspended {
  background: color-mix(in srgb, #ef4444 20%, transparent);
  color: #f87171;
}

.hr-emp-detail-perms-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
}

.hr-emp-detail-perm {
  height: 32px;
  padding: 0 0.65rem;
  border-radius: 7px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);
  font: inherit;
  font-size: 0.74rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.hr-emp-detail-perm:hover {
  border-color: color-mix(in srgb, var(--foreground) 28%, var(--border));
}

.hr-emp-detail-perm.is-granted {
  border-color: transparent;
  background: #22c55e;
  color: #052e16;
  font-weight: 600;
}

.hr-emp-detail-perm.is-granted:hover {
  background: #16a34a;
}
`;
