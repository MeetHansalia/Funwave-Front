export const departmentPayoutClassNames = {
  section: "hr-pay-dept-section",
  header: "hr-pay-dept-header",
  titleBlock: "hr-pay-dept-title-block",
  title: "hr-pay-dept-title",
  subtitle: "hr-pay-dept-subtitle",
  clearBtn: "hr-pay-dept-clear",
  grid: "hr-pay-dept-grid",
  card: "hr-pay-dept-card",
  cardActive: "hr-pay-dept-card is-active",
  cardTop: "hr-pay-dept-card-top",
  icon: "hr-pay-dept-icon",
  iconAccent: "hr-pay-dept-icon is-accent",
  iconAmber: "hr-pay-dept-icon is-amber",
  iconCyan: "hr-pay-dept-icon is-cyan",
  iconGreen: "hr-pay-dept-icon is-green",
  iconOrange: "hr-pay-dept-icon is-orange",
  iconViolet: "hr-pay-dept-icon is-violet",
  iconRose: "hr-pay-dept-icon is-rose",
  meta: "hr-pay-dept-meta",
  name: "hr-pay-dept-name",
  count: "hr-pay-dept-count",
  avatars: "hr-pay-dept-avatars",
  avatar: "hr-pay-dept-avatar",
  payout: "hr-pay-dept-payout",
  payoutValue: "hr-pay-dept-payout-value",
  payoutLabel: "hr-pay-dept-payout-label",
  stats: "hr-pay-dept-stats",
  stat: "hr-pay-dept-stat",
  statValue: "hr-pay-dept-stat-value",
  statLabel: "hr-pay-dept-stat-label",
  paid: "is-paid",
  pending: "is-pending",
  footer: "hr-pay-dept-footer",
  cta: "hr-pay-dept-cta",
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

export const departmentPayoutCss = `
.hr-pay-dept-section {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.hr-pay-dept-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.hr-pay-dept-title-block {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.hr-pay-dept-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.02em;
}

.hr-pay-dept-subtitle {
  margin: 0;
  font-size: 0.82rem;
  color: var(--label);
}

.hr-pay-dept-clear {
  border: none;
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
}

.hr-pay-dept-clear:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.hr-pay-dept-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
}

.hr-pay-dept-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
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

.hr-pay-dept-card:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
}

.hr-pay-dept-card.is-active {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 35%, transparent);
}

.hr-pay-dept-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.hr-pay-dept-icon {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}

.hr-pay-dept-icon.is-amber {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: #f59e0b;
}

.hr-pay-dept-icon.is-cyan {
  background: color-mix(in srgb, #38bdf8 16%, transparent);
  color: #38bdf8;
}

.hr-pay-dept-icon.is-green {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.hr-pay-dept-icon.is-orange {
  background: color-mix(in srgb, #f97316 16%, transparent);
  color: #f97316;
}

.hr-pay-dept-icon.is-violet {
  background: color-mix(in srgb, #a78bfa 16%, transparent);
  color: #a78bfa;
}

.hr-pay-dept-icon.is-rose {
  background: color-mix(in srgb, #fb7185 16%, transparent);
  color: #fb7185;
}

.hr-pay-dept-meta {
  min-width: 0;
  flex: 1;
}

.hr-pay-dept-name {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-pay-dept-count {
  margin: 0.2rem 0 0;
  font-size: 0.76rem;
  color: var(--label);
}

.hr-pay-dept-avatars {
  display: flex;
  align-items: center;
  padding-left: 0.3rem;
  flex-shrink: 0;
}

.hr-pay-dept-avatar {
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

.hr-pay-dept-payout {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.7rem 0.8rem;
  border-radius: 10px;
  background: var(--card-muted);
}

.hr-pay-dept-payout-value {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.02em;
}

.hr-pay-dept-payout-label {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--label);
}

.hr-pay-dept-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
}

.hr-pay-dept-stat {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.55rem 0.5rem;
  border-radius: 10px;
  background: color-mix(in srgb, var(--card-muted) 70%, transparent);
}

.hr-pay-dept-stat-value {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1;
}

.hr-pay-dept-stat-label {
  font-size: 0.68rem;
  color: var(--label);
  font-weight: 500;
}

.hr-pay-dept-stat.is-paid .hr-pay-dept-stat-value {
  color: #22c55e;
}

.hr-pay-dept-stat.is-pending .hr-pay-dept-stat-value {
  color: #f59e0b;
}

.hr-pay-dept-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.hr-pay-dept-cta {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent);
}

@keyframes hrPayDeptFadeUp {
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
  .hr-pay-dept-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hr-pay-dept-grid {
    grid-template-columns: 1fr;
  }

  .hr-pay-dept-card:hover {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hr-pay-dept-card:hover {
    transform: none;
  }
}
`;
