export const productsClassNames = {
  content: "dash-content products-page",
  hero: "products-hero",
  heroRow: "products-hero-row",
  titleBlock: "products-title-block",
  heading: "products-heading",
  copy: "products-copy",
  actions: "products-actions",
  secondaryBtn: "products-secondary-btn",
  addBtn: "products-add-btn",
  statsGrid: "products-stats-grid",
  statCard: "products-stat-card",
  iconTotal: "products-stat-icon is-total",
  iconInStock: "products-stat-icon is-in-stock",
  iconLowStock: "products-stat-icon is-low-stock",
  iconOutOfStock: "products-stat-icon is-out-of-stock",
  statBody: "products-stat-body",
  statLabel: "products-stat-label",
  valueTotal: "products-stat-value is-total",
  valueInStock: "products-stat-value is-in-stock",
  valueLowStock: "products-stat-value is-low-stock",
  valueOutOfStock: "products-stat-value is-out-of-stock",
};

export const productsCss = `
.products-page {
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

.products-hero {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.15rem 1.2rem 1.2rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
}

.products-hero-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.products-title-block {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.products-heading {
  margin: 0;
  font-size: clamp(1.55rem, 2.3vw, 1.9rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1.15;
}

.products-copy {
  margin: 0;
  font-size: 0.86rem;
  color: var(--label);
  line-height: 1.45;
}

.products-actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
}

.products-secondary-btn,
.products-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 38px;
  padding: 0 0.95rem;
  border-radius: 9px;
  font: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.products-secondary-btn {
  border: 1px solid var(--border);
  background: var(--card-muted);
  color: var(--foreground);
}

.products-secondary-btn:hover {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
}

.products-add-btn {
  border: none;
  background: #22c55e;
  color: #052e16;
  box-shadow: 0 4px 14px color-mix(in srgb, #22c55e 28%, transparent);
}

.products-add-btn:hover {
  background: #16a34a;
}

.products-secondary-btn:active,
.products-add-btn:active {
  transform: translateY(1px);
}

.products-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.85rem;
}

.products-stat-card {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1.05rem 1.1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.products-stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.products-stat-icon.is-total {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.products-stat-icon.is-in-stock {
  background: color-mix(in srgb, #22c55e 16%, transparent);
  color: #22c55e;
}

.products-stat-icon.is-low-stock {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  color: #f59e0b;
}

.products-stat-icon.is-out-of-stock {
  background: color-mix(in srgb, #ef4444 16%, transparent);
  color: #ef4444;
}

.products-stat-body {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.products-stat-label {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--label);
}

.products-stat-value {
  margin: 0;
  font-size: clamp(1.45rem, 2.2vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--foreground);
}

.products-stat-value.is-in-stock {
  color: #22c55e;
}

.products-stat-value.is-low-stock {
  color: #f59e0b;
}

.products-stat-value.is-out-of-stock {
  color: #ef4444;
}

@media (max-width: 1100px) {
  .products-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .products-stats-grid {
    grid-template-columns: 1fr;
  }

  .products-hero-row {
    align-items: flex-start;
  }
}
`;
