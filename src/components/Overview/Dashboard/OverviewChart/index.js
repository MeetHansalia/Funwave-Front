"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  OVERVIEW_CHART_CONFIG,
  OVERVIEW_CHART_MONTHS,
  OVERVIEW_CHART_TABS,
} from "@/constants/dashboard";
import {
  colors,
  overviewChartClassNames as styles,
  overviewChartCss,
  overviewChartStyles as sx,
} from "./style";

const PAD = { top: 16, right: 14, bottom: 32, left: 46 };
const BAR_RADIUS = 5;
const DEFAULT_SIZE = { width: 640, height: 280 };

const buildSmoothPath = (points) => {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
};

const roundedBarPath = (x, y, width, height, radius) => {
  const r = Math.min(radius, width / 2, Math.max(height, 0));
  if (height <= 0) return "";
  if (height < r) {
    return `M ${x} ${y + height} L ${x} ${y} L ${x + width} ${y} L ${x + width} ${y + height} Z`;
  }
  return `
    M ${x} ${y + height}
    L ${x} ${y + r}
    Q ${x} ${y} ${x + r} ${y}
    L ${x + width - r} ${y}
    Q ${x + width} ${y} ${x + width} ${y + r}
    L ${x + width} ${y + height}
    Z
  `;
};

const OverviewChart = () => {
  const wrapRef = useRef(null);
  const [activeTab, setActiveTab] = useState(OVERVIEW_CHART_TABS[0]);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [redrawKey, setRedrawKey] = useState(0);
  const [size, setSize] = useState(DEFAULT_SIZE);

  const config = OVERVIEW_CHART_CONFIG[activeTab] || OVERVIEW_CHART_CONFIG.Revenue;
  const isBar = config.type === "bar";
  const width = Math.max(size.width, 1);
  const height = Math.max(size.height, 1);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node || typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextWidth = Math.round(entry.contentRect.width);
      const nextHeight = Math.round(entry.contentRect.height);
      setSize((prev) => {
        if (prev.width === nextWidth && prev.height === nextHeight) return prev;
        return { width: nextWidth, height: nextHeight };
      });
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setHoverIndex(null);
    setRedrawKey((key) => key + 1);
  }, [activeTab]);

  const chart = useMemo(() => {
    const values = config.series;
    const max = config.max || Math.max(...values) * 1.1;
    const plotW = Math.max(width - PAD.left - PAD.right, 1);
    const plotH = Math.max(height - PAD.top - PAD.bottom, 1);
    const baseY = PAD.top + plotH;
    const ticks = config.ticks || [0, max / 2, max];

    if (config.type === "bar") {
      const band = plotW / values.length;
      const barWidth = Math.min(36, band * 0.58);
      const points = values.map((value, index) => {
        const barHeight = (value / max) * plotH;
        const x = PAD.left + index * band + (band - barWidth) / 2;
        const y = baseY - barHeight;
        return {
          x: x + barWidth / 2,
          y,
          value,
          label: OVERVIEW_CHART_MONTHS[index],
          path: roundedBarPath(x, y, barWidth, barHeight, BAR_RADIUS),
        };
      });
      return { points, ticks, max, plotH, baseY, type: "bar" };
    }

    const step = plotW / Math.max(values.length - 1, 1);
    const points = values.map((value, index) => ({
      x: PAD.left + index * step,
      y: PAD.top + plotH - (value / max) * plotH,
      value,
      label: OVERVIEW_CHART_MONTHS[index],
    }));
    const line = buildSmoothPath(points);
    const area = `${line} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`;

    return { points, line, area, ticks, max, plotH, baseY, type: "area" };
  }, [config, width, height]);

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    let nearest = 0;
    let best = Infinity;
    chart.points.forEach((point, index) => {
      const dist = Math.abs(point.x - x);
      if (dist < best) {
        best = dist;
        nearest = index;
      }
    });
    setHoverIndex(nearest);
  };

  const activePoint = hoverIndex != null ? chart.points[hoverIndex] : null;
  const gradientId = `od-overview-fill-${activeTab}-${redrawKey}`;

  return (
    <>
      <style>{overviewChartCss}</style>
      <section className={styles.card}>
        <div style={sx.header}>
          <div style={sx.titleBlock}>
            <h2 style={sx.title}>Overview</h2>
            <p style={sx.subtitle}>Monthly performance for the current year</p>
          </div>
          <div style={sx.tabs} role="tablist" aria-label="Overview metric">
            {OVERVIEW_CHART_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`${styles.tab}${activeTab === tab ? " is-active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={wrapRef}
          style={sx.chartWrap}
          onMouseMove={onMove}
          onMouseLeave={() => setHoverIndex(null)}
        >
          {activePoint ? (
            <div
              style={{
                ...sx.tooltip,
                left: `${(activePoint.x / width) * 100}%`,
              }}
            >
              <p style={sx.tipLabel}>{activePoint.label}</p>
              <p style={sx.tipValue}>{config.formatTip(activePoint.value)}</p>
            </div>
          ) : null}

          <svg
            key={`${redrawKey}-${width}-${height}`}
            className={styles.chart}
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="xMidYMid meet"
            aria-label={`${activeTab} overview chart`}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {chart.ticks.map((tick) => {
              const y = PAD.top + chart.plotH - (tick / chart.max) * chart.plotH;
              return (
                <g key={`tick-${tick}`}>
                  <line
                    x1={PAD.left}
                    x2={width - PAD.right}
                    y1={y}
                    y2={y}
                    stroke={colors.grid}
                    strokeWidth="1"
                    strokeDasharray={tick === 0 ? undefined : "4 4"}
                  />
                  <text
                    x={PAD.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill={colors.muted}
                    fontSize="11"
                  >
                    {config.formatY(tick)}
                  </text>
                </g>
              );
            })}

            {chart.points.map((point) => (
              <text
                key={`month-${point.label}`}
                x={point.x}
                y={height - 10}
                textAnchor="middle"
                fill={colors.muted}
                fontSize="11"
              >
                {point.label}
              </text>
            ))}

            {isBar
              ? chart.points.map((point, index) => (
                  <path
                    key={`bar-${point.label}`}
                    className={`${styles.bar}${hoverIndex === index ? " is-active" : ""}`}
                    d={point.path}
                    fill="var(--accent)"
                    style={{ animationDelay: `${index * 45}ms` }}
                  />
                ))
              : (
                <>
                  <path
                    className={`${styles.area} is-redrawing`}
                    d={chart.area}
                    fill={`url(#${gradientId})`}
                  />
                  <path
                    className={`${styles.path} is-redrawing`}
                    d={chart.line}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              )}

            {!isBar && activePoint ? (
              <g className={styles.point}>
                <line
                  className={styles.cursor}
                  x1={activePoint.x}
                  x2={activePoint.x}
                  y1={PAD.top}
                  y2={PAD.top + chart.plotH}
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="7"
                  fill="var(--accent)"
                  fillOpacity="0.2"
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="3.5"
                  fill="var(--accent)"
                  stroke="var(--card)"
                  strokeWidth="2"
                />
              </g>
            ) : null}
          </svg>
        </div>
      </section>
    </>
  );
};

export default OverviewChart;
