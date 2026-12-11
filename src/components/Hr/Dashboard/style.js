export const hrDashboardClassNames = {
  content: "dash-content hr-dashboard",
  header: "hr-dashboard-header",
  headerRow: "hr-dashboard-header-row",
  headerLeft: "hr-dashboard-header-left",
  heading: "hr-dashboard-heading",
  headingBar: "hr-dashboard-heading-bar",
  dateRange: "hr-dashboard-date-range",
  addBtn: "hr-dashboard-add-btn",
  addBtnPlus: "hr-dashboard-add-btn-plus",
  cardsGrid: "hr-dashboard-cards-grid",
  statCard: "hr-dashboard-stat-card",
  statTop: "hr-dashboard-stat-top",
  iconBadge: "hr-dashboard-icon-badge",
  trendPillUp: "hr-dashboard-trend-pill is-up",
  trendPillDown: "hr-dashboard-trend-pill is-down",
  statValue: "hr-dashboard-stat-value",
  statLabel: "hr-dashboard-stat-label",
  sparkWrap: "hr-dashboard-spark-wrap",
  announcementCard: "hr-dashboard-announcement-card",
  announcementTop: "hr-dashboard-announcement-top",
  announcementMenuBtn: "hr-dashboard-announcement-menu",
  announcementBody: "hr-dashboard-announcement-body",
  announcementTitle: "hr-dashboard-announcement-title",
  announcementCopy: "hr-dashboard-announcement-copy",
  announcementBtn: "hr-dashboard-announcement-btn",
  announcementArt: "hr-dashboard-announcement-art",
  bottomGrid: "hr-dashboard-bottom-grid",
  teamAttendanceGrid: "hr-dashboard-team-attendance-grid",
  scheduleTaskGrid: "hr-dashboard-schedule-task-grid",
};

export const hrDashboardCss = `
.hr-dashboard {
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

.hr-dashboard-header {
  opacity: 0;
  translate: 0 10px;
  animation: hrFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.hr-dashboard-header.is-entered {
  animation: none;
  opacity: 1;
  translate: 0 0;
}

.hr-dashboard-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.hr-dashboard-header-left {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.hr-dashboard-heading {
  margin: 0;
  font-size: clamp(1.45rem, 2.2vw, 1.8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1.15;
}

.hr-dashboard-heading-bar {
  display: block;
  width: 34px;
  height: 3px;
  border-radius: 999px;
  background: var(--accent);
}

.hr-dashboard-date-range {
  margin: 0.1rem 0 0;
  font-size: 0.8rem;
  color: var(--label);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.hr-dashboard-add-btn {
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

.hr-dashboard-add-btn:hover {
  background: var(--accent-hover);
}

.hr-dashboard-add-btn:active {
  transform: translateY(1px);
}

.hr-dashboard-add-btn-plus {
  font-size: 1.05rem;
  line-height: 1;
}

.hr-dashboard-cards-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr)) minmax(260px, 1.65fr);
  gap: 0.85rem;
  align-items: stretch;
}

.hr-dashboard-stat-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1rem 1rem 0.7rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  overflow: hidden;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.hr-dashboard-stat-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-dashboard-stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.95rem;
}

.hr-dashboard-icon-badge {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
  flex-shrink: 0;
}

.hr-dashboard-trend-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
}

.hr-dashboard-trend-pill.is-up {
  background: color-mix(in srgb, var(--accent) 14%, var(--card-muted));
  color: color-mix(in srgb, var(--accent) 65%, var(--foreground));
}

.hr-dashboard-trend-pill.is-down {
  background: color-mix(in srgb, #ef4444 14%, var(--card-muted));
  color: #ef4444;
}

.hr-dashboard-stat-value {
  margin: 0;
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1.1;
}

.hr-dashboard-stat-label {
  margin: 0.3rem 0 0;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--label);
}

.hr-dashboard-spark-wrap {
  margin-top: auto;
  padding-top: 0.65rem;
}

.hr-dashboard-sparkline {
  width: 100%;
  height: 36px;
  display: block;
}

.hr-dashboard-announcement-card {
  position: relative;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  padding: 1.2rem 1.25rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  overflow: hidden;
  min-height: 186px;
  transition: border-color 0.2s ease;
}

.hr-dashboard-announcement-card:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-dashboard-announcement-body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.9rem;
  max-width: 62%;
}

.hr-dashboard-announcement-title {
  margin: 0;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-dashboard-announcement-copy {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  line-height: 1.45;
  color: var(--label);
}

.hr-dashboard-announcement-btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding: 0 1.1rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card-muted) 65%, transparent);
  color: var(--foreground);
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.hr-dashboard-announcement-btn:hover {
  background: var(--card-muted);
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-dashboard-announcement-art {
  position: absolute;
  right: 0.25rem;
  bottom: -0.15rem;
  pointer-events: none;
  color: var(--foreground);
}

.hr-dashboard-bottom-grid,
.hr-dashboard-team-attendance-grid {
  display: grid;
  grid-template-columns: minmax(290px, 0.9fr) minmax(0, 1.85fr);
  gap: 0.85rem;
  align-items: stretch;
}

.hr-dashboard-schedule-task-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr);
  gap: 0.85rem;
  align-items: stretch;
}

@keyframes hrFadeUp {
  from {
    opacity: 0;
    translate: 0 14px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

@media (max-width: 1280px) {
  .hr-dashboard-cards-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .hr-dashboard-bottom-grid,
  .hr-dashboard-team-attendance-grid,
  .hr-dashboard-schedule-task-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hr-dashboard-cards-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .hr-dashboard-cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hr-dashboard-header {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
  }
}
`;
