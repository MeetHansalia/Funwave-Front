export const productsStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    margin: 0,
    fontSize: "0.78rem",
    color: "var(--label)",
  },
  breadcrumbSep: {
    opacity: 0.7,
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "1rem",
    flexWrap: "wrap",
  },
  titleBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    minWidth: 0,
  },
  heading: {
    margin: 0,
    fontSize: "clamp(1.45rem, 2vw, 1.75rem)",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    color: "var(--foreground)",
  },
  copy: {
    margin: 0,
    color: "var(--label)",
    fontSize: "0.86rem",
    lineHeight: 1.45,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.85rem",
    flexWrap: "wrap",
  },
  tabs: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.2rem",
    padding: "0.2rem",
    borderRadius: "10px",
    background: "var(--card)",
    border: "1px solid var(--border)",
  },
  tools: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    flexWrap: "wrap",
  },
  search: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.45rem",
    height: "36px",
    minWidth: "220px",
    padding: "0 0.75rem",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "var(--card)",
    color: "var(--label)",
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    color: "var(--foreground)",
    font: "inherit",
    fontSize: "0.82rem",
  },
  panel: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    overflow: "hidden",
  },
  tableWrap: {
    width: "100%",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "860px",
  },
  productCell: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    minWidth: 0,
  },
  productText: {
    display: "flex",
    flexDirection: "column",
    gap: "0.12rem",
    minWidth: 0,
  },
  productName: {
    margin: 0,
    fontSize: "0.88rem",
    fontWeight: 650,
    color: "var(--foreground)",
  },
  productDesc: {
    margin: 0,
    fontSize: "0.74rem",
    color: "var(--label)",
    lineHeight: 1.35,
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    flexWrap: "wrap",
    padding: "0.85rem 1rem",
    borderTop: "1px solid var(--border)",
  },
  footerMeta: {
    margin: 0,
    fontSize: "0.78rem",
    color: "var(--label)",
  },
  footerControls: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    flexWrap: "wrap",
  },
  rowsLabel: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    fontSize: "0.78rem",
    color: "var(--label)",
  },
  pageList: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.25rem",
  },
};

export const productsClassNames = {
  content: "dash-content products-page",
  breadcrumbLink: "products-breadcrumb-link",
  addBtn: "products-add-btn",
  tab: "products-tab",
  toolBtn: "products-tool-btn",
  th: "products-th",
  td: "products-td",
  icon: "products-icon",
  category: "products-category",
  status: "products-status",
  moreBtn: "products-more-btn",
  pageBtn: "products-page-btn",
  rowsSelect: "products-rows-select",
};

export const productsCss = `
.products-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.products-breadcrumb-link {
  border: none;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: inherit;
  padding: 0;
  cursor: pointer;
}

.products-breadcrumb-link:hover {
  color: var(--foreground);
}

.products-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 36px;
  padding: 0 0.95rem;
  border: none;
  border-radius: 8px;
  background: var(--accent);
  color: #0a0a0a;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 650;
  cursor: pointer;
  white-space: nowrap;
  transition: filter 0.15s ease, background 0.15s ease;
}

.products-add-btn:hover {
  filter: brightness(1.05);
}

.products-tab {
  border: none;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.products-tab.is-active {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.products-tab:hover:not(.is-active) {
  color: var(--foreground);
  background: var(--card-muted);
}

.products-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 36px;
  padding: 0 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 550;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.products-tool-btn:hover {
  background: var(--card-muted);
  border-color: color-mix(in srgb, var(--accent) 25%, var(--border));
}

.products-th {
  text-align: left;
  padding: 0.85rem 1rem;
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--label);
  border-bottom: 1px solid var(--border);
  background: color-mix(in srgb, var(--card-muted) 55%, transparent);
  white-space: nowrap;
}

.products-td {
  padding: 0.9rem 1rem;
  border-bottom: 1px solid color-mix(in srgb, var(--border) 85%, transparent);
  vertical-align: middle;
  font-size: 0.84rem;
  color: var(--foreground);
}

.products-page tbody tr:last-child .products-td {
  border-bottom: none;
}

.products-page tbody tr:hover .products-td {
  background: color-mix(in srgb, var(--card-muted) 70%, transparent);
}

.products-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 1px solid transparent;
}

.products-category {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--card-muted) 70%, transparent);
  color: var(--foreground);
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
}

.products-status {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 650;
  white-space: nowrap;
}

.products-more-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--label);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.products-more-btn:hover {
  background: var(--card-muted);
  color: var(--foreground);
}

.products-rows-select {
  height: 32px;
  padding: 0 0.45rem;
  border-radius: 7px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: 0.78rem;
}

.products-page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  min-width: 32px;
  height: 32px;
  padding: 0 0.55rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 550;
  cursor: pointer;
}

.products-page-btn.is-active {
  background: var(--accent);
  border-color: var(--accent);
  color: #0a0a0a;
  font-weight: 700;
}

.products-page-btn:hover:not(:disabled):not(.is-active) {
  background: var(--card-muted);
}

.products-page-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.products-add-btn:focus-visible,
.products-tab:focus-visible,
.products-tool-btn:focus-visible,
.products-more-btn:focus-visible,
.products-page-btn:focus-visible,
.products-breadcrumb-link:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}

@media (max-width: 900px) {
  .products-page .products-tools-row {
    width: 100%;
  }
}
`;
