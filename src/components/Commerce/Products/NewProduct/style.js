export const newProductStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    margin: 0,
    fontSize: "0.8rem",
    color: "var(--label)",
    flexWrap: "wrap",
  },
  breadcrumbTrail: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    flexWrap: "wrap",
    minWidth: 0,
  },
  breadcrumbCurrent: {
    color: "var(--foreground)",
    fontWeight: 600,
  },
  breadcrumbSep: {
    display: "inline-flex",
    alignItems: "center",
    color: "var(--label)",
    opacity: 0.75,
  },
  titleBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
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
  layout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.7fr) minmax(260px, 0.85fr)",
    gap: "0.85rem",
    alignItems: "start",
  },
  card: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "1.15rem 1.2rem 1.25rem",
  },
  cardTitle: {
    margin: 0,
    fontSize: "1rem",
    fontWeight: 700,
    color: "var(--foreground)",
    letterSpacing: "-0.02em",
  },
  cardSubtitle: {
    margin: "0.3rem 0 0",
    fontSize: "0.78rem",
    color: "var(--label)",
    lineHeight: 1.4,
  },
  formStack: {
    display: "flex",
    flexDirection: "column",
    gap: "0.95rem",
    marginTop: "1.1rem",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  label: {
    margin: 0,
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "var(--foreground)",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0.85rem",
  },
  sideStack: {
    display: "flex",
    flexDirection: "column",
    gap: "0.85rem",
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    gap: "0.55rem",
  },
};

export const newProductClassNames = {
  content: "dash-content new-product-page",
  backBtn: "new-product-back-btn",
  breadcrumbLink: "new-product-breadcrumb-link",
  input: "new-product-input",
  textarea: "new-product-textarea",
  select: "new-product-select",
  createBtn: "new-product-create-btn",
  cancelBtn: "new-product-cancel-btn",
};

export const newProductCss = `
.new-product-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.new-product-back-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--card-muted) 80%, transparent);
  color: var(--foreground);
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.new-product-back-btn:hover {
  background: var(--card-muted);
  border-color: color-mix(in srgb, var(--accent) 28%, var(--border));
}

.new-product-breadcrumb-link {
  border: none;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: inherit;
  padding: 0;
  cursor: pointer;
}

.new-product-breadcrumb-link:hover {
  color: var(--foreground);
}

.new-product-input,
.new-product-textarea,
.new-product-select {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--card-muted) 70%, var(--card));
  color: var(--foreground);
  font: inherit;
  font-size: 0.88rem;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
}

.new-product-input,
.new-product-select {
  height: 42px;
  padding: 0 0.85rem;
}

.new-product-textarea {
  min-height: 120px;
  padding: 0.75rem 0.85rem;
  resize: vertical;
  line-height: 1.45;
}

.new-product-input::placeholder,
.new-product-textarea::placeholder {
  color: var(--label);
  opacity: 1;
}

.new-product-input:focus,
.new-product-textarea:focus,
.new-product-select:focus {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.new-product-select {
  appearance: none;
  background-image:
    linear-gradient(45deg, transparent 50%, var(--label) 50%),
    linear-gradient(135deg, var(--label) 50%, transparent 50%);
  background-position:
    calc(100% - 16px) calc(50% - 3px),
    calc(100% - 11px) calc(50% - 3px);
  background-size: 5px 5px, 5px 5px;
  background-repeat: no-repeat;
  padding-right: 2rem;
  cursor: pointer;
}

.new-product-create-btn,
.new-product-cancel-btn {
  width: 100%;
  height: 42px;
  border-radius: 8px;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 650;
  cursor: pointer;
  transition: filter 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.new-product-create-btn {
  border: none;
  background: var(--accent);
  color: #0a0a0a;
}

.new-product-create-btn:hover {
  filter: brightness(1.05);
}

.new-product-cancel-btn {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);
}

.new-product-cancel-btn:hover {
  background: var(--card-muted);
}

.new-product-back-btn:focus-visible,
.new-product-breadcrumb-link:focus-visible,
.new-product-input:focus-visible,
.new-product-textarea:focus-visible,
.new-product-select:focus-visible,
.new-product-create-btn:focus-visible,
.new-product-cancel-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}

@media (max-width: 980px) {
  .new-product-page .new-product-layout {
    grid-template-columns: 1fr !important;
  }
}
`;
