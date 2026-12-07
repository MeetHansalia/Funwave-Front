export const dashboardClassNames = {
  content: "dash-content od-dashboard",
  header: "od-dashboard-header",
  statsGrid: "od-stats-grid",
  lowerGrid: "od-lower-grid",
  sideColumn: "od-side-column",
  bottomGrid: "od-bottom-grid",
};

export const dashboardStyles = {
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
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "0.75rem",
  },
  lowerGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.7fr) minmax(250px, 0.85fr)",
    gap: "0.75rem",
    alignItems: "start",
  },
  sideColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    minWidth: 0,
    minHeight: 0,
  },
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.7fr) minmax(260px, 0.85fr)",
    gap: "0.75rem",
    alignItems: "stretch",
  },
};

export const dashboardCss = `
.od-dashboard {
  padding: 1rem 1.1rem 1.15rem !important;
  margin: 0.85rem 1rem 1rem !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.od-dashboard .od-stats-grid {
  overflow: visible;
  padding-top: 0.1rem;
  padding-bottom: 0.15rem;
}

.od-dashboard .od-stats-grid,
.od-dashboard .od-lower-grid,
.od-dashboard .od-bottom-grid {
  width: 100%;
}

.od-dashboard .od-side-column > * {
  flex: 0 0 auto;
}

.od-dashboard-header {
  opacity: 0;
  translate: 0 10px;
  animation: odFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.od-dashboard-header.is-entered,
.od-traffic-sources.is-entered,
.od-monthly-goals.is-entered,
.od-recent-orders.is-entered,
.od-recent-activity.is-entered {
  animation: none;
  opacity: 1;
  translate: 0 0;
}

.od-traffic-sources.od-enter,
.od-monthly-goals.od-enter {
  opacity: 0;
  translate: 0 14px;
  animation: odFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.od-traffic-sources.od-enter {
  animation-delay: 0.28s;
}

.od-monthly-goals.od-enter {
  animation-delay: 0.36s;
}

@keyframes odFadeUp {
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
  .od-dashboard .od-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }

  .od-dashboard .od-lower-grid,
  .od-dashboard .od-bottom-grid {
    grid-template-columns: 1fr !important;
  }
}

@media (max-width: 640px) {
  .od-dashboard .od-stats-grid {
    grid-template-columns: 1fr !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .od-dashboard-header,
  .od-traffic-sources.od-enter,
  .od-monthly-goals.od-enter,
  .od-recent-orders,
  .od-recent-activity,
  .od-stat-card,
  .od-stat-spark {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
    stroke-dashoffset: 0 !important;
  }
}
`;
