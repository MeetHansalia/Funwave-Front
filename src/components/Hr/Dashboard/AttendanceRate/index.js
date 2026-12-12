"use client";

import { useState } from "react";
import {
  HR_ATTENDANCE_AXIS_TICKS,
  HR_ATTENDANCE_BY_PERIOD,
  HR_ATTENDANCE_FILTER_OPTIONS,
  HR_ATTENDANCE_LEGEND,
  HR_ATTENDANCE_SEGMENT_LABELS,
  HR_ATTENDANCE_SEGMENTS,
} from "@/utils/staticData";
import {
  attendanceDotClassNames as dotClassNames,
  attendanceRateClassNames as classNames,
  attendanceRateCss,
  attendanceSegmentClassNames as segmentClassNames,
  getColumnsStyle,
  getPercentBottomStyle,
  getSegmentStyle,
  getTooltipStyle,
} from "./style";

const getSegmentMidpoint = (item, segment) => {
  if (segment === "oneTime") return item.oneTime / 2;
  if (segment === "late") return item.oneTime + item.late / 2;
  return item.oneTime + item.late + item.absent / 2;
};

const AttendanceRate = ({
  showFilters = true,
  initialPeriod = "month",
}) => {
  const [period, setPeriod] = useState(initialPeriod);
  const [hovered, setHovered] = useState(null);
  const data = HR_ATTENDANCE_BY_PERIOD[period] || HR_ATTENDANCE_BY_PERIOD.month;
  const columnsStyle = getColumnsStyle(data.length);

  const handlePeriodChange = (nextPeriod) => {
    setPeriod(nextPeriod);
    setHovered(null);
  };

  return (
    <section className={classNames.card} aria-labelledby="hr-attendance-title">
      <style>{attendanceRateCss}</style>

      <header className={classNames.header}>
        <h2 id="hr-attendance-title" className={classNames.title}>
          Attendance Rate
        </h2>

        <div className={classNames.actions}>
          {showFilters ? (
            <div
              className={classNames.filterGroup}
              role="group"
              aria-label="Attendance time range"
            >
              {HR_ATTENDANCE_FILTER_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={
                    period === option.id
                      ? classNames.filterBtnActive
                      : classNames.filterBtn
                  }
                  aria-pressed={period === option.id}
                  onClick={() => handlePeriodChange(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ) : null}

          <button type="button" className={classNames.downloadBtn}>
            Download Report
          </button>
        </div>
      </header>

      <div className={classNames.chart}>
        <div
          className={classNames.plot}
          onMouseLeave={() => setHovered(null)}
        >
          {HR_ATTENDANCE_AXIS_TICKS.map((tick) => (
            <span
              key={`tick-${tick}`}
              className={classNames.tick}
              style={getPercentBottomStyle(tick)}
            >
              {tick}%
            </span>
          ))}

          {HR_ATTENDANCE_AXIS_TICKS.map((tick) => (
            <span
              key={`line-${tick}`}
              className={classNames.gridline}
              style={getPercentBottomStyle(tick)}
              aria-hidden="true"
            />
          ))}

          <div className={classNames.bars} style={columnsStyle}>
            {data.map((item, itemIndex) => (
              <div key={item.label} className={classNames.barCol}>
                <div
                  className={classNames.bar}
                  role="img"
                  aria-label={`${item.label}: One Time ${item.oneTime}%, Late ${item.late}%, Absent ${item.absent}%`}
                >
                  {HR_ATTENDANCE_SEGMENTS.map((segment) => (
                    <span
                      key={segment}
                      className={segmentClassNames[segment]}
                      style={getSegmentStyle(item[segment])}
                      onMouseEnter={() =>
                        setHovered({
                          heading: item.label,
                          itemIndex,
                          segment,
                          label: HR_ATTENDANCE_SEGMENT_LABELS[segment],
                          value: item[segment],
                          bottom: getSegmentMidpoint(item, segment),
                        })
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {hovered ? (
            <div
              role="tooltip"
              className={
                hovered.itemIndex >= Math.floor(data.length * 0.65)
                  ? classNames.tooltipFlipped
                  : classNames.tooltip
              }
              style={getTooltipStyle(
                hovered.itemIndex,
                data.length,
                hovered.bottom,
              )}
            >
              <div className={classNames.tooltipHeader}>{hovered.heading}</div>
              <div className={classNames.tooltipBody}>
                <span
                  className={dotClassNames[hovered.segment]}
                  aria-hidden="true"
                />
                <span>{hovered.label}:</span>
                <span className={classNames.tooltipValue}>
                  {hovered.value}%
                </span>
              </div>
            </div>
          ) : null}
        </div>

        <div className={classNames.months} style={columnsStyle}>
          {data.map((item) => (
            <span key={item.label} className={classNames.month}>
              {item.label}
            </span>
          ))}
        </div>

        <ul className={classNames.legend}>
          {HR_ATTENDANCE_LEGEND.map(({ key, label }) => (
            <li key={key} className={classNames.legendItem}>
              <span className={dotClassNames[key]} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AttendanceRate;
