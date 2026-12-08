export const trafficSourcesStyles = {
  title: {
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "var(--foreground)",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: "0.2rem 0 0",
    fontSize: "0.74rem",
    color: "var(--label)",
  },
  chartWrap: {
    position: "relative",
    width: "100%",
    maxWidth: 140,
    margin: "0 auto",
    aspectRatio: "1 / 1",
  },
  chart: {
    width: "100%",
    height: "100%",
    display: "block",
  },
  centerLabel: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
  },
  centerValue: {
    margin: 0,
    fontSize: "1.05rem",
    fontWeight: 700,
    color: "var(--foreground)",
    letterSpacing: "-0.02em",
  },
  centerHint: {
    margin: "0.1rem 0 0",
    fontSize: "0.68rem",
    color: "var(--label)",
  },
  legend: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "0.45rem",
  },
  legendLeft: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    color: "var(--foreground)",
    fontWeight: 500,
  },
  swatch: {
    width: 7,
    height: 7,
    borderRadius: "999px",
    flexShrink: 0,
  },
  legendValue: {
    color: "var(--label)",
    fontWeight: 600,
  },
};

export const trafficSourcesClassNames = {
  card: "od-traffic-sources",
  body: "od-traffic-body",
  arc: "od-traffic-arc",
  legendItem: "od-traffic-legend-item",
};

export const trafficSourcesCss = `
.od-traffic-sources {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 0.95rem 1rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 0;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-traffic-sources:hover {
  border-color: color-mix(in srgb, var(--accent) 20%, var(--border));
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.25),
    0 2px 4px -2px rgba(0, 0, 0, 0.2);
}

.od-traffic-body {
  display: grid;
  grid-template-columns: minmax(100px, 1fr) minmax(100px, 0.95fr);
  gap: 0.75rem;
  align-items: center;
  flex: 1;
}

.od-traffic-arc {
  stroke-dasharray: var(--od-arc-length) 100;
  stroke-dashoffset: 100;
  animation: odDonutDraw 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.od-traffic-legend-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.55rem;
  font-size: 0.76rem;
  padding: 0.12rem 0.2rem;
  border-radius: 7px;
  transition: background 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.od-traffic-legend-item:hover {
  background: var(--card-muted);
  transform: translateX(2px);
}

@keyframes odDonutDraw {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: var(--od-arc-offset);
  }
}

@media (max-width: 420px) {
  .od-traffic-body {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .od-traffic-arc {
    animation: none !important;
    stroke-dashoffset: var(--od-arc-offset) !important;
  }
}
`;
