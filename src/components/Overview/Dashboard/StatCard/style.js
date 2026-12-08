export const colors = {
  up: "#22c55e",
  down: "#ef4444",
  muted: "var(--label)",
  fg: "var(--foreground)",
  card: "var(--card)",
  border: "var(--border)",
  iconBg: "var(--card-muted)",
};

export const statCardStyles = {
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "0.75rem",
  },
  label: {
    margin: 0,
    fontSize: "0.75rem",
    fontWeight: 500,
    color: colors.muted,
    letterSpacing: "0.01em",
  },
  value: {
    margin: "0.2rem 0 0",
    fontSize: "1.28rem",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    color: colors.fg,
    lineHeight: 1.1,
  },
  changeRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.3rem",
    marginTop: "0.3rem",
    fontSize: "0.72rem",
    fontWeight: 600,
  },
  sparkline: {
    width: "100%",
    height: 40,
    display: "block",
  },
};

export const statCardClassNames = {
  card: "od-stat-card",
  iconWrap: "od-stat-icon",
  sparkArea: "od-stat-spark-area",
  sparkPath: "od-stat-spark",
  sparkWrap: "od-stat-spark-wrap",
  point: "od-stat-point",
  trendIcon: "od-stat-trend",
};

export const statCardCss = `
.od-stat-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.95rem 0.95rem 0;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 0;
  overflow: hidden;
  cursor: default;
  opacity: 0;
  translate: 0 10px;
  animation: odStatEnter 0.55s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-stat-card.is-entered {
  animation: none;
  opacity: 1;
  translate: 0 0;
}

.od-stat-card:hover,
.od-stat-card.is-entered:hover {
  border-color: color-mix(in srgb, var(--accent) 20%, var(--border));
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.25),
    0 2px 4px -2px rgba(0, 0, 0, 0.2);
}

.od-stat-card:hover .od-stat-icon,
.od-stat-card.is-entered:hover .od-stat-icon {
  transform: scale(1.1);
}

.od-stat-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  flex-shrink: 0;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-stat-trend {
  width: 14px;
  height: 14px;
  display: block;
}

.od-stat-spark-wrap {
  width: 100%;
  height: 40px;
  margin-top: auto;
}

.od-stat-spark-area {
  opacity: 0;
  animation: odSparkArea 0.9s ease 0.35s forwards;
}

.od-stat-spark {
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: odSparkDraw 1.15s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards;
}

.od-stat-point {
  pointer-events: none;
}

@keyframes odStatEnter {
  from {
    opacity: 0;
    translate: 0 12px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

@keyframes odSparkDraw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes odSparkArea {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .od-stat-card,
  .od-stat-spark,
  .od-stat-spark-area {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
    stroke-dashoffset: 0 !important;
  }
}
`;
