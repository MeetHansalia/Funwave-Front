export const hrDashboardClassNames = {
  content: "dash-content hr-dashboard",
  header: "hr-dashboard-header",
};

export const hrDashboardStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.85rem",
  },
  heading: {
    margin: 0,
    fontSize: "clamp(1.35rem, 2vw, 1.65rem)",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    color: "var(--foreground)",
  },
  copy: {
    margin: "0.25rem 0 0",
    color: "var(--label)",
    maxWidth: "52ch",
    lineHeight: 1.45,
    fontSize: "0.84rem",
  },
  welcome: {
    margin: "0.25rem 0 0",
    fontWeight: 600,
    color: "var(--foreground)",
    fontSize: "0.84rem",
  },
};

export const hrDashboardCss = `
.hr-dashboard {
  padding: 1rem 1.1rem 1.15rem !important;
  margin: 0.85rem 1rem 1rem !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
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

@media (prefers-reduced-motion: reduce) {
  .hr-dashboard-header {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
  }
}
`;
