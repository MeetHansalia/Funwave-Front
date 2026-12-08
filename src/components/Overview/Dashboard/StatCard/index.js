"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  colors,
  statCardClassNames as styles,
  statCardCss,
  statCardStyles as sx,
} from "./style";
import { DollarIcon, UsersIcon, CartIcon, EyeIcon, TrendUpIcon, TrendDownIcon } from "./icons";

const ICON_MAP = {
  dollar: DollarIcon,
  users: UsersIcon,
  cart: CartIcon,
  eye: EyeIcon,
};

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

const StatCard = ({
  label,
  value,
  change,
  positive,
  icon,
  sparkColor,
  iconColor,
  iconBg,
  sparkline,
  index = 0,
}) => {
  const [entered, setEntered] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const Icon = ICON_MAP[icon] || DollarIcon;
  const TrendIcon = positive ? TrendUpIcon : TrendDownIcon;
  const changeColor = positive ? colors.up : colors.down;
  const gradientId = `od-spark-fill-${icon}-${index}`;

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 700 + index * 80);
    return () => window.clearTimeout(timer);
  }, [index]);

  const chart = useMemo(() => {
    const width = 280;
    const height = 40;
    const padX = 4;
    const padY = 6;
    const values = sparkline?.length ? sparkline : [20, 28, 24, 36, 32, 44, 40, 52];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = Math.max(max - min, 1);
    const step = (width - padX * 2) / Math.max(values.length - 1, 1);

    const points = values.map((v, i) => ({
      x: padX + i * step,
      y: height - padY - ((v - min) / range) * (height - padY * 2),
      value: v,
    }));

    const line = buildSmoothPath(points);
    const area = `${line} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

    return { width, height, points, line, area, values };
  }, [sparkline]);

  const onSparkMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    const next = Math.round(ratio * (chart.points.length - 1));
    setHoverIndex(Math.max(0, Math.min(chart.points.length - 1, next)));
  };

  const activePoint =
    hoverIndex != null ? chart.points[hoverIndex] : chart.points[chart.points.length - 1];

  return (
    <>
      <style>{statCardCss}</style>
      <article
        className={`${styles.card}${entered ? " is-entered" : ""}`}
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <div style={sx.header}>
          <div>
            <p style={sx.label}>{label}</p>
            <h3 style={sx.value}>{value}</h3>
            <div style={{ ...sx.changeRow, color: changeColor }}>
              <TrendIcon className={styles.trendIcon} color={changeColor} />
              <span>{change}</span>
            </div>
          </div>
          <div
            className={styles.iconWrap}
            style={{ background: iconBg || colors.iconBg, color: iconColor || sparkColor }}
          >
            <Icon color={iconColor || sparkColor} />
          </div>
        </div>

        <div
          className={styles.sparkWrap}
          onMouseMove={onSparkMove}
          onMouseLeave={() => setHoverIndex(null)}
        >
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            preserveAspectRatio="none"
            style={sx.sparkline}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={sparkColor} stopOpacity="0.35" />
                <stop offset="100%" stopColor={sparkColor} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path className={styles.sparkArea} d={chart.area} fill={`url(#${gradientId})`} />
            <path
              className={styles.sparkPath}
              d={chart.line}
              fill="none"
              stroke={sparkColor}
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {activePoint ? (
              <g className={styles.point}>
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="6"
                  fill={sparkColor}
                  fillOpacity="0.22"
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="3.25"
                  fill={sparkColor}
                  stroke="var(--card)"
                  strokeWidth="2"
                />
              </g>
            ) : null}
          </svg>
        </div>
      </article>
    </>
  );
};

export default StatCard;
