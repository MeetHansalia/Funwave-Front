export const addProductStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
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

export const addProductClassNames = {
  content: "dash-content add-product-page",
  input: "add-product-input",
  textarea: "add-product-textarea",
  select: "add-product-select",
  selectWrap: "add-product-select-wrap",
  selectTrigger: "add-product-select-trigger",
  selectTriggerPlaceholder: "add-product-select-trigger is-placeholder",
  selectChevron: "add-product-select-chevron",
  selectChevronOpen: "add-product-select-chevron is-open",
  selectMenu: "add-product-select-menu",
  selectOption: "add-product-select-option",
  selectOptionActive: "add-product-select-option is-active",
  createBtn: "add-product-create-btn",
  cancelBtn: "add-product-cancel-btn",
};

export const addProductCss = `
.add-product-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.add-product-input,
.add-product-textarea,
.add-product-select {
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

.add-product-input,
.add-product-select {
  height: 42px;
  padding: 0 0.85rem;
}

.add-product-textarea {
  min-height: 120px;
  padding: 0.75rem 0.85rem;
  resize: vertical;
  line-height: 1.45;
}

.add-product-input::placeholder,
.add-product-textarea::placeholder {
  color: var(--label);
  opacity: 1;
}

.add-product-input:focus,
.add-product-textarea:focus,
.add-product-select:focus {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.add-product-select {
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

.add-product-select-wrap {
  position: relative;
  width: 100%;
}

.add-product-select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  height: 42px;
  padding: 0 0.85rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--card-muted) 70%, var(--card));
  color: var(--foreground);
  font: inherit;
  font-size: 0.88rem;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
}

.add-product-select-trigger.is-placeholder {
  color: var(--label);
}

.add-product-select-trigger:hover {
  border-color: color-mix(in srgb, var(--foreground) 18%, var(--border));
}

.add-product-select-trigger:focus,
.add-product-select-trigger[aria-expanded="true"] {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
  outline: none;
}

.add-product-select-chevron {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-right: 1.5px solid var(--label);
  border-bottom: 1.5px solid var(--label);
  transform: rotate(45deg) translateY(-1px);
  transition: transform 0.15s ease;
}

.add-product-select-chevron.is-open {
  transform: rotate(225deg) translateY(-1px);
}

.add-product-select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 30;
  padding: 0.3rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--card-muted) 55%, var(--card));
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
}

.add-product-select-option {
  display: block;
  width: 100%;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--foreground);
  font: inherit;
  font-size: 0.86rem;
  font-weight: 500;
  text-align: left;
  padding: 0.55rem 0.65rem;
  cursor: pointer;
}

.add-product-select-option:hover,
.add-product-select-option.is-active {
  background: color-mix(in srgb, var(--foreground) 8%, transparent);
}

.add-product-create-btn,
.add-product-cancel-btn {
  width: 100%;
  height: 42px;
  border-radius: 8px;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 650;
  cursor: pointer;
  transition: filter 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.add-product-create-btn {
  border: none;
  background: var(--accent);
  color: #0a0a0a;
}

.add-product-create-btn:hover {
  filter: brightness(1.05);
}

.add-product-cancel-btn {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);
}

.add-product-cancel-btn:hover {
  background: var(--card-muted);
}

.add-product-input:focus-visible,
.add-product-textarea:focus-visible,
.add-product-select:focus-visible,
.add-product-select-trigger:focus-visible,
.add-product-create-btn:focus-visible,
.add-product-cancel-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}

@media (max-width: 980px) {
  .add-product-page .add-product-layout {
    grid-template-columns: 1fr !important;
  }
}
`;
