export const employeeTypeClassNames = {
  card: "hr-emp-type-card",
  header: "hr-emp-type-header",
  title: "hr-emp-type-title",
  body: "hr-emp-type-body",
  chartWrap: "hr-emp-type-chart-wrap",
  chart: "hr-emp-type-chart",
  arc: "hr-emp-type-arc",
  arcActive: "hr-emp-type-arc is-active",
  center: "hr-emp-type-center",
  centerValue: "hr-emp-type-center-value",
  centerHint: "hr-emp-type-center-hint",
  legend: "hr-emp-type-legend",
  legendItem: "hr-emp-type-legend-item",
  legendItemActive: "hr-emp-type-legend-item is-active",
  legendDot: "hr-emp-type-legend-dot",
  legendValue: "hr-emp-type-legend-value",
  legendLabel: "hr-emp-type-legend-label",
  tooltip: "hr-emp-type-tooltip",
  tooltipFlipped: "hr-emp-type-tooltip is-flipped",
  tooltipHeader: "hr-emp-type-tooltip-header",
  tooltipBody: "hr-emp-type-tooltip-body",
  tooltipDot: "hr-emp-type-tooltip-dot",
  tooltipValue: "hr-emp-type-tooltip-value",
};

export const getLegendDotStyle = (color) => ({ background: color });

export const getArcStyle = (length, dashoffset, delay) => ({
  ["--hr-arc-length"]: String(length),
  ["--hr-arc-offset"]: String(dashoffset),
  animationDelay: delay,
});

export const getTooltipStyle = (x, y) => ({
  left: `${x}px`,
  top: `${y}px`,
});

export const employeeTypeCss = `
.hr-emp-type-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.15rem 1.2rem 1.1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
  height: 100%;
}

.hr-emp-type-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.hr-emp-type-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-emp-type-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.35rem;
  flex: 1;
}

.hr-emp-type-chart-wrap {
  position: relative;
  width: min(100%, 210px);
  aspect-ratio: 1 / 1;
}

.hr-emp-type-chart {
  width: 100%;
  height: 100%;
  display: block;
}

.hr-emp-type-arc {
  stroke-dasharray: var(--hr-arc-length) 100;
  stroke-dashoffset: 100;
  cursor: pointer;
  pointer-events: stroke;
  transition: filter 0.15s ease, stroke-width 0.15s ease;
  animation: hrEmpTypeDraw 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.hr-emp-type-arc.is-active {
  filter: brightness(1.18);
}

.hr-emp-type-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.hr-emp-type-center-value {
  margin: 0;
  font-size: clamp(1.55rem, 3vw, 1.9rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1;
}

.hr-emp-type-center-hint {
  margin: 0.35rem 0 0;
  font-size: 0.8rem;
  color: var(--label);
}

.hr-emp-type-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
}

.hr-emp-type-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--foreground);
  padding: 0.2rem 0.35rem;
  border-radius: 7px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.hr-emp-type-legend-item:hover,
.hr-emp-type-legend-item.is-active {
  background: var(--card-muted);
}

.hr-emp-type-tooltip {
  position: absolute;
  z-index: 10;
  pointer-events: none;
  min-width: 128px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
  overflow: hidden;
  transform: translate(12px, -50%);
}

.hr-emp-type-tooltip.is-flipped {
  transform: translate(calc(-100% - 12px), -50%);
}

.hr-emp-type-tooltip-header {
  padding: 0.4rem 0.65rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--label);
  background: var(--card-muted);
  border-bottom: 1px solid var(--border);
}

.hr-emp-type-tooltip-body {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.65rem;
  font-size: 0.76rem;
  color: var(--label);
  white-space: nowrap;
}

.hr-emp-type-tooltip-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.hr-emp-type-tooltip-value {
  margin-left: auto;
  font-weight: 700;
  color: var(--foreground);
}

.hr-emp-type-legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.hr-emp-type-legend-value {
  font-weight: 700;
}

.hr-emp-type-legend-label {
  color: var(--label);
  font-weight: 500;
}

@keyframes hrEmpTypeDraw {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: var(--hr-arc-offset);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hr-emp-type-arc {
    animation: none !important;
    stroke-dashoffset: var(--hr-arc-offset) !important;
  }
}
`;
