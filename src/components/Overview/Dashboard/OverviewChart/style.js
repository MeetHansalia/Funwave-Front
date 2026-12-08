export const colors = {
  accent: "var(--accent)",
  muted: "var(--label)",
  fg: "var(--foreground)",
  card: "var(--card)",
  border: "var(--border)",
  grid: "color-mix(in srgb, var(--border) 70%, transparent)",
};

export const overviewChartStyles = {
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "1rem",
    flexWrap: "wrap",
    flexShrink: 0,
  },
  titleBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    minWidth: 0,
  },
  title: {
    margin: 0,
    fontSize: "1.05rem",
    fontWeight: 700,
    color: colors.fg,
    letterSpacing: "-0.02em",
    lineHeight: 1.25,
  },
  subtitle: {
    margin: 0,
    fontSize: "0.75rem",
    color: colors.muted,
    lineHeight: 1.35,
  },
  tabs: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.15rem",
    padding: "0.18rem",
    borderRadius: "9px",
    background: "var(--card-muted)",
    border: "1px solid var(--border)",
    flexShrink: 0,
    marginTop: "0.1rem",
  },
  chartWrap: {
    position: "relative",
    width: "100%",
    height: 280,
    maxWidth: "100%",
    marginTop: "0.85rem",
    flexShrink: 0,
  },
  tooltip: {
    position: "absolute",
    top: 8,
    transform: "translateX(-50%)",
    padding: "0.4rem 0.65rem",
    borderRadius: "8px",
    background: "var(--popover, var(--card))",
    border: "1px solid var(--border)",
    boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
    pointerEvents: "none",
    whiteSpace: "nowrap",
    zIndex: 2,
  },
  tipLabel: {
    margin: 0,
    fontSize: "0.7rem",
    color: colors.muted,
  },
  tipValue: {
    margin: "0.1rem 0 0",
    fontSize: "0.85rem",
    fontWeight: 650,
    color: colors.fg,
  },
};

export const overviewChartClassNames = {
  card: "od-overview-card",
  tab: "od-overview-tab",
  chart: "od-overview-chart",
  area: "od-overview-area",
  path: "od-overview-path",
  bar: "od-overview-bar",
  cursor: "od-overview-cursor",
  point: "od-overview-point",
};

export const overviewChartCss = `
.od-overview-card {
  display: flex;
  flex-direction: column;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem 1.35rem 1.1rem;
  min-width: 0;
  height: auto;
  align-self: stretch;
  opacity: 0;
  translate: 0 12px;
  animation: odOverviewEnter 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.12s forwards;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-overview-card:hover {
  border-color: color-mix(in srgb, var(--accent) 18%, var(--border));
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.22),
    0 2px 4px -2px rgba(0, 0, 0, 0.18);
}

.od-overview-tab {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.32rem 0.7rem;
  border-radius: 7px;
  cursor: pointer;
  transition:
    background 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-overview-tab:hover {
  color: var(--foreground);
}

.od-overview-tab.is-active {
  background: var(--card);
  color: var(--foreground);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.od-overview-chart {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
  aspect-ratio: auto;
}

.od-overview-area,
.od-overview-path {
  transition: opacity 0.2s ease;
}

.od-overview-path.is-redrawing {
  stroke-dasharray: 1200;
  stroke-dashoffset: 1200;
  animation: odChartDraw 0.9s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

.od-overview-area.is-redrawing {
  opacity: 0;
  animation: odChartFade 0.75s ease 0.15s forwards;
}

.od-overview-bar {
  transform-box: fill-box;
  transform-origin: bottom center;
  transform: scaleY(0);
  opacity: 0.92;
  animation: odBarGrow 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  transition: opacity 0.2s ease, filter 0.2s ease;
}

.od-overview-bar.is-active {
  opacity: 1;
  filter: brightness(1.12);
}

.od-overview-cursor {
  stroke: color-mix(in srgb, var(--accent) 45%, transparent);
  stroke-dasharray: 3 3;
}

.od-overview-point {
  pointer-events: none;
}

@keyframes odOverviewEnter {
  from {
    opacity: 0;
    translate: 0 14px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

@keyframes odChartDraw {
  to { stroke-dashoffset: 0; }
}

@keyframes odChartFade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes odBarGrow {
  from {
    transform: scaleY(0);
    opacity: 0.4;
  }
  to {
    transform: scaleY(1);
    opacity: 0.92;
  }
}

@media (prefers-reduced-motion: reduce) {
  .od-overview-card,
  .od-overview-path.is-redrawing,
  .od-overview-area.is-redrawing,
  .od-overview-bar {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
    stroke-dashoffset: 0 !important;
    transform: none !important;
  }
}
`;
