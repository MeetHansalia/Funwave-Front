export const pageBreadcrumbStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    margin: "0 0 0.85rem",
    fontSize: "0.8rem",
    color: "var(--label)",
    flexWrap: "wrap",
  },
  trail: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    flexWrap: "wrap",
    minWidth: 0,
  },
  current: {
    color: "var(--foreground)",
    fontWeight: 600,
  },
  sep: {
    display: "inline-flex",
    alignItems: "center",
    color: "var(--label)",
    opacity: 0.75,
  },
};

export const pageBreadcrumbClassNames = {
  backBtn: "page-breadcrumb-back-btn",
  link: "page-breadcrumb-link",
};

export const pageBreadcrumbCss = `
.page-breadcrumb-back-btn {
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

.page-breadcrumb-back-btn:hover {
  background: var(--card-muted);
  border-color: color-mix(in srgb, var(--accent) 28%, var(--border));
}

.page-breadcrumb-link {
  border: none;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: inherit;
  padding: 0;
  cursor: pointer;
}

.page-breadcrumb-link:hover {
  color: var(--foreground);
}

.page-breadcrumb-back-btn:focus-visible,
.page-breadcrumb-link:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  outline-offset: 2px;
}
`;
