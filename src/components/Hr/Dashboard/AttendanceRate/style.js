export const attendanceRateClassNames = {
  card: "hr-attendance-card",
  header: "hr-attendance-header",
  title: "hr-attendance-title",
  actions: "hr-attendance-actions",
  filterGroup: "hr-attendance-filters",
  filterBtn: "hr-attendance-filter-btn",
  filterBtnActive: "hr-attendance-filter-btn is-active",
  downloadBtn: "hr-attendance-download-btn",
  chart: "hr-attendance-chart",
  plot: "hr-attendance-plot",
  tick: "hr-attendance-tick",
  gridline: "hr-attendance-gridline",
  bars: "hr-attendance-bars",
  barCol: "hr-attendance-bar-col",
  bar: "hr-attendance-bar",
  months: "hr-attendance-months",
  month: "hr-attendance-month",
  legend: "hr-attendance-legend",
  legendItem: "hr-attendance-legend-item",
  tooltip: "hr-attendance-tooltip",
  tooltipFlipped: "hr-attendance-tooltip is-flipped",
  tooltipHeader: "hr-attendance-tooltip-header",
  tooltipBody: "hr-attendance-tooltip-body",
  tooltipValue: "hr-attendance-tooltip-value",
};

export const attendanceSegmentClassNames = {
  oneTime: "hr-attendance-seg is-one-time",
  late: "hr-attendance-seg is-late",
  absent: "hr-attendance-seg is-absent",
};

export const attendanceDotClassNames = {
  oneTime: "hr-attendance-dot is-one-time",
  late: "hr-attendance-dot is-late",
  absent: "hr-attendance-dot is-absent",
};

export const getPercentBottomStyle = (value) => ({ bottom: `${value}%` });

export const getSegmentStyle = (value) => ({ height: `${value}%` });

export const getColumnsStyle = (count) => ({
  gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
});

export const getTooltipStyle = (index, total, bottomPercent) => ({
  left: `${((index + 0.5) / total) * 100}%`,
  bottom: `${Math.min(Math.max(bottomPercent, 8), 88)}%`,
});

export const attendanceRateCss = `
.hr-attendance-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.15rem 1.2rem 1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-attendance-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hr-attendance-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-attendance-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.hr-attendance-filters {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  gap: 2px;
}

.hr-attendance-filter-btn {
  height: 28px;
  padding: 0 0.7rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--label);
  font: inherit;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.hr-attendance-filter-btn:hover {
  color: var(--foreground);
}

.hr-attendance-filter-btn.is-active {
  background: var(--accent);
  color: #ffffff;
}

.hr-attendance-download-btn {
  height: 36px;
  padding: 0 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.hr-attendance-download-btn:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.hr-attendance-chart {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.hr-attendance-plot {
  position: relative;
  height: 240px;
  margin: 0.5rem 0 0 44px;
}

.hr-attendance-tick {
  position: absolute;
  left: -44px;
  width: 34px;
  text-align: right;
  transform: translateY(50%);
  font-size: 0.72rem;
  line-height: 1;
  color: var(--label);
}

.hr-attendance-gridline {
  position: absolute;
  left: 0;
  right: 0;
  height: 0;
  border-top: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
}

.hr-attendance-bars {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
}

.hr-attendance-bar-col {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: 100%;
}

.hr-attendance-bar {
  width: 10px;
  height: 100%;
  display: flex;
  flex-direction: column-reverse;
  border-radius: 999px;
  overflow: hidden;
}

.hr-attendance-seg {
  display: block;
  width: 100%;
  flex-shrink: 0;
  cursor: pointer;
  transition: filter 0.15s ease;
}

.hr-attendance-seg:hover {
  filter: brightness(1.18);
}

.hr-attendance-tooltip {
  position: absolute;
  z-index: 10;
  pointer-events: none;
  min-width: 132px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
  overflow: hidden;
  transform: translate(12px, 50%);
}

.hr-attendance-tooltip.is-flipped {
  transform: translate(calc(-100% - 12px), 50%);
}

.hr-attendance-tooltip-header {
  padding: 0.4rem 0.65rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--label);
  background: var(--card-muted);
  border-bottom: 1px solid var(--border);
}

.hr-attendance-tooltip-body {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.65rem;
  font-size: 0.76rem;
  color: var(--label);
  white-space: nowrap;
}

.hr-attendance-tooltip-value {
  margin-left: auto;
  font-weight: 700;
  color: var(--foreground);
}

.hr-attendance-seg.is-one-time,
.hr-attendance-dot.is-one-time {
  background: var(--accent);
}

.hr-attendance-seg.is-late,
.hr-attendance-dot.is-late {
  background: #f97316;
}

.hr-attendance-seg.is-absent,
.hr-attendance-dot.is-absent {
  background: color-mix(in srgb, var(--label) 55%, var(--card));
}

.hr-attendance-months {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  margin: 0.6rem 0 0 44px;
}

.hr-attendance-month {
  text-align: center;
  font-size: 0.72rem;
  color: var(--label);
}

.hr-attendance-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.1rem;
  list-style: none;
  margin: 0.9rem 0 0;
  padding: 0;
}

.hr-attendance-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: var(--foreground);
}

.hr-attendance-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
}

@media (max-width: 640px) {
  .hr-attendance-plot,
  .hr-attendance-months {
    margin-left: 34px;
  }

  .hr-attendance-tick {
    left: -34px;
    width: 26px;
    font-size: 0.62rem;
  }

  .hr-attendance-month {
    font-size: 0.6rem;
  }
}
`;
