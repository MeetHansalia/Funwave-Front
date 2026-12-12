export const departmentCardsClassNames = {
  section: "hr-dept-section",
  header: "hr-dept-header",
  title: "hr-dept-title",
  subtitle: "hr-dept-subtitle",
  grid: "hr-dept-grid",
  card: "hr-dept-card",
  cardTop: "hr-dept-card-top",
  icon: "hr-dept-icon",
  iconAccent: "hr-dept-icon is-accent",
  iconAmber: "hr-dept-icon is-amber",
  iconCyan: "hr-dept-icon is-cyan",
  iconGreen: "hr-dept-icon is-green",
  iconOrange: "hr-dept-icon is-orange",
  iconViolet: "hr-dept-icon is-violet",
  iconRose: "hr-dept-icon is-rose",
  meta: "hr-dept-meta",
  name: "hr-dept-name",
  count: "hr-dept-count",
  avatars: "hr-dept-avatars",
  avatar: "hr-dept-avatar",
  stats: "hr-dept-stats",
  stat: "hr-dept-stat",
  statValue: "hr-dept-stat-value",
  statLabel: "hr-dept-stat-label",
  present: "is-present",
  late: "is-late",
  absent: "is-absent",
  footer: "hr-dept-footer",
  cta: "hr-dept-cta",
};

export const getIconClassName = (tone, classNames) => {
  if (tone === "amber") return classNames.iconAmber;
  if (tone === "cyan") return classNames.iconCyan;
  if (tone === "green") return classNames.iconGreen;
  if (tone === "orange") return classNames.iconOrange;
  if (tone === "violet") return classNames.iconViolet;
  if (tone === "rose") return classNames.iconRose;
  return classNames.iconAccent;
};

export const departmentCardsCss = `
.hr-dept-section {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  opacity: 0;
  translate: 0 12px;
  animation: hrDeptFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards;
}

.hr-dept-header {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.hr-dept-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.02em;
}

.hr-dept-subtitle {
  margin: 0;
  font-size: 0.82rem;
  color: var(--label);
}

.hr-dept-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
}

.hr-dept-card {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  padding: 1.05rem 1.1rem 1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  text-align: left;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    transform 0.18s ease,
    box-shadow 0.18s ease;
}

.hr-dept-card:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
}

.hr-dept-card:active {
  transform: translateY(0);
}

.hr-dept-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.hr-dept-icon {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}

.hr-dept-icon.is-amber {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: #f59e0b;
}

.hr-dept-icon.is-cyan {
  background: color-mix(in srgb, #38bdf8 16%, transparent);
  color: #38bdf8;
}

.hr-dept-icon.is-green {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.hr-dept-icon.is-orange {
  background: color-mix(in srgb, #f97316 16%, transparent);
  color: #f97316;
}

.hr-dept-icon.is-violet {
  background: color-mix(in srgb, #a78bfa 16%, transparent);
  color: #a78bfa;
}

.hr-dept-icon.is-rose {
  background: color-mix(in srgb, #fb7185 16%, transparent);
  color: #fb7185;
}

.hr-dept-meta {
  min-width: 0;
  flex: 1;
}

.hr-dept-name {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-dept-count {
  margin: 0.2rem 0 0;
  font-size: 0.76rem;
  color: var(--label);
}

.hr-dept-avatars {
  display: flex;
  align-items: center;
  padding-left: 0.3rem;
  flex-shrink: 0;
}

.hr-dept-avatar {
  width: 28px;
  height: 28px;
  margin-left: -8px;
  border-radius: 999px;
  border: 2px solid var(--card);
  display: grid;
  place-items: center;
  font-size: 0.62rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent) 16%, var(--card-muted));
  color: var(--accent);
}

.hr-dept-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
}

.hr-dept-stat {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.55rem 0.5rem;
  border-radius: 10px;
  background: var(--card-muted);
  border: 1px solid transparent;
}

.hr-dept-stat-value {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1;
}

.hr-dept-stat-label {
  font-size: 0.68rem;
  color: var(--label);
  font-weight: 500;
}

.hr-dept-stat.is-present .hr-dept-stat-value {
  color: var(--accent);
}

.hr-dept-stat.is-late .hr-dept-stat-value {
  color: #f97316;
}

.hr-dept-stat.is-absent .hr-dept-stat-value {
  color: color-mix(in srgb, var(--label) 80%, var(--foreground));
}

.hr-dept-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.hr-dept-cta {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent);
}

@keyframes hrDeptFadeUp {
  from {
    opacity: 0;
    translate: 0 14px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

@media (max-width: 1100px) {
  .hr-dept-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hr-dept-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hr-dept-section {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
  }

  .hr-dept-card:hover {
    transform: none;
  }
}
`;
