"use client";

import { useState } from "react";
import {
  HR_EMPLOYEE_TYPE_TOTAL,
  HR_EMPLOYEE_TYPES,
} from "@/utils/staticData";
import { HR_ATTENDANCE_TEXT } from "@/utils/variables";
import {
  employeeTypeClassNames as classNames,
  employeeTypeCss,
  getArcStyle,
  getLegendDotStyle,
  getTooltipStyle,
} from "./style";

const SIZE = 220;
const CX = 110;
const CY = 110;
const RADIUS = 78;
const STROKE_WIDTH = 22;
const PATH_LENGTH = 100;
const GAP = 1.8;

const TYPE_TOTAL = HR_EMPLOYEE_TYPES.reduce(
  (sum, item) => sum + item.value,
  0,
);

const TYPE_ARCS = (() => {
  let offset = 0;

  return HR_EMPLOYEE_TYPES.map((item, index) => {
    const share = (item.value / TYPE_TOTAL) * PATH_LENGTH;
    const length = Number(Math.max(share - GAP, 0.5).toFixed(2));
    const dashoffset = Number((-offset).toFixed(2));
    offset += share;
    const percent = Math.round((item.value / TYPE_TOTAL) * 100);

    return {
      ...item,
      length,
      dashoffset,
      percent,
      delay: `${0.35 + index * 0.12}s`,
    };
  });
})();

const EmployeeType = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [tooltip, setTooltip] = useState(null);

  const handleArcEnter = (event, arc) => {
    const wrap = event.currentTarget.closest(`.${classNames.chartWrap}`);
    if (!wrap) return;

    const rect = wrap.getBoundingClientRect();
    setHoveredId(arc.id);
    setTooltip({
      label: arc.label,
      value: arc.value,
      percent: arc.percent,
      color: arc.color,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      flip: event.clientX - rect.left > rect.width * 0.55,
    });
  };

  const handleArcMove = (event) => {
    const wrap = event.currentTarget.closest(`.${classNames.chartWrap}`);
    if (!wrap || !tooltip) return;

    const rect = wrap.getBoundingClientRect();
    setTooltip((prev) =>
      prev
        ? {
            ...prev,
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            flip: event.clientX - rect.left > rect.width * 0.55,
          }
        : prev,
    );
  };

  const clearChartHover = () => {
    setHoveredId(null);
    setTooltip(null);
  };

  return (
    <section className={classNames.card} aria-labelledby="hr-employee-type-title">
      <style>{employeeTypeCss}</style>

      <header className={classNames.header}>
        <h2 id="hr-employee-type-title" className={classNames.title}>
          {HR_ATTENDANCE_TEXT.employeeTypeTitle}
        </h2>
      </header>

      <div className={classNames.body}>
        <div className={classNames.chartWrap} onMouseLeave={clearChartHover}>
          <svg
            className={classNames.chart}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label="Employee type distribution"
          >
            <circle
              cx={CX}
              cy={CY}
              r={RADIUS}
              fill="none"
              stroke="var(--border)"
              strokeWidth={STROKE_WIDTH}
              opacity="0.35"
            />
            {TYPE_ARCS.map((arc) => (
              <circle
                key={arc.id}
                className={
                  hoveredId === arc.id ? classNames.arcActive : classNames.arc
                }
                cx={CX}
                cy={CY}
                r={RADIUS}
                fill="none"
                stroke={arc.color}
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="round"
                pathLength={PATH_LENGTH}
                style={getArcStyle(arc.length, arc.dashoffset, arc.delay)}
                transform={`rotate(-90 ${CX} ${CY})`}
                onMouseEnter={(event) => handleArcEnter(event, arc)}
                onMouseMove={handleArcMove}
              >
                <title>
                  {arc.label}: {arc.value} ({arc.percent}%)
                </title>
              </circle>
            ))}
          </svg>

          <div className={classNames.center}>
            <p className={classNames.centerValue}>{HR_EMPLOYEE_TYPE_TOTAL}</p>
            <p className={classNames.centerHint}>
              {HR_ATTENDANCE_TEXT.employeeTypeCenterHint}
            </p>
          </div>

          {tooltip ? (
            <div
              role="tooltip"
              className={
                tooltip.flip ? classNames.tooltipFlipped : classNames.tooltip
              }
              style={getTooltipStyle(tooltip.x, tooltip.y)}
            >
              <div className={classNames.tooltipHeader}>{tooltip.label}</div>
              <div className={classNames.tooltipBody}>
                <span
                  className={classNames.tooltipDot}
                  style={getLegendDotStyle(tooltip.color)}
                  aria-hidden="true"
                />
                <span>{tooltip.value}</span>
                <span className={classNames.tooltipValue}>
                  {tooltip.percent}%
                </span>
              </div>
            </div>
          ) : null}
        </div>

        <ul className={classNames.legend}>
          {TYPE_ARCS.map((item) => (
            <li
              key={item.id}
              className={
                hoveredId === item.id
                  ? classNames.legendItemActive
                  : classNames.legendItem
              }
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <span
                className={classNames.legendDot}
                style={getLegendDotStyle(item.color)}
                aria-hidden="true"
              />
              <span className={classNames.legendValue}>{item.value}</span>
              <span className={classNames.legendLabel}>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default EmployeeType;
