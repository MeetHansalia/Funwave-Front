export const newOrderStyles = {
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
  card: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "1.15rem 1.2rem 1.25rem",
    maxWidth: "42rem",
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
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.55rem",
    marginTop: "0.35rem",
  },
};

export const newOrderClassNames = {
  content: "dash-content new-order-page",
  input: "new-order-input",
  select: "new-order-select",
  createBtn: "new-order-create-btn",
  cancelBtn: "new-order-cancel-btn",
};

export const newOrderCss = `
.new-order-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.new-order-input,
.new-order-select {
  width: 100%;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--card-muted) 70%, var(--card));
  color: var(--foreground);
  font: inherit;
  font-size: 0.88rem;
  outline: none;
  padding: 0 0.85rem;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
}

.new-order-input::placeholder {
  color: var(--label);
  opacity: 1;
}

.new-order-input:focus,
.new-order-select:focus {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.new-order-select {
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

.new-order-create-btn,
.new-order-cancel-btn {
  min-width: 8.5rem;
  height: 42px;
  padding: 0 1rem;
  border-radius: 8px;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 650;
  cursor: pointer;
  transition: filter 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.new-order-create-btn {
  border: none;
  background: var(--accent);
  color: #0a0a0a;
}

.new-order-create-btn:hover {
  filter: brightness(1.05);
}

.new-order-cancel-btn {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);
}

.new-order-cancel-btn:hover {
  background: var(--card-muted);
}

.new-order-input:focus-visible,
.new-order-select:focus-visible,
.new-order-create-btn:focus-visible,
.new-order-cancel-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}
`;
