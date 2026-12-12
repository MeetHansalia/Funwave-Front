"use client";

import { useState } from "react";
import { TRAFFIC_SOURCES, TRAFFIC_TOTAL_VISITS } from "@/utils/staticData";
import { TRAFFIC_SUBTITLE } from "@/utils/variables";
import {
  trafficSourcesClassNames as classNames,
  trafficSourcesCss,
  trafficSourcesStyles as styles,
} from "./style";

const SIZE = 180;
const CX = 90;
const CY = 90;
const RADIUS = 62;
const STROKE_WIDTH = 18;
const PATH_LENGTH = 100;
const GAP = 1.2;

const TRAFFIC_ARCS = (() => {
  let offset = 0;

  return TRAFFIC_SOURCES.map((source, index) => {
    const length = Number((source.value - GAP).toFixed(2));
    const dashoffset = Number((-offset).toFixed(2));
    offset += source.value;

    return {
      ...source,
      length,
      dashoffset,
      delay: `${0.4 + index * 0.12}s`,
    };
  });
})();

const TrafficSources = () => {
  const [entered, setEntered] = useState(false);
  const cardClassName = entered
    ? `${classNames.card} is-entered`
    : `${classNames.card} od-enter`;

  const handleEnterEnd = (event) => {
    if (event.animationName === "odFadeUp") {
      setEntered(true);
    }
  };

  return (
    <section className={cardClassName} onAnimationEnd={handleEnterEnd}>
      <style>{trafficSourcesCss}</style>
      <h2 style={styles.title}>Traffic Sources</h2>
      <p style={styles.subtitle}>{TRAFFIC_SUBTITLE}</p>

      <div className={classNames.body}>
        <div style={styles.chartWrap}>
          <svg
            style={styles.chart}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label="Traffic sources donut chart"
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
            {TRAFFIC_ARCS.map((arc) => (
              <circle
                key={arc.label}
                className={classNames.arc}
                cx={CX}
                cy={CY}
                r={RADIUS}
                fill="none"
                stroke={arc.color}
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="butt"
                pathLength={PATH_LENGTH}
                style={{
                  ["--od-arc-length"]: String(arc.length),
                  ["--od-arc-offset"]: String(arc.dashoffset),
                  animationDelay: arc.delay,
                }}
                transform={`rotate(-90 ${CX} ${CY})`}
              />
            ))}
          </svg>
          <div style={styles.centerLabel}>
            <p style={styles.centerValue}>{TRAFFIC_TOTAL_VISITS}</p>
            <p style={styles.centerHint}>Visits</p>
          </div>
        </div>

        <ul style={styles.legend}>
          {TRAFFIC_SOURCES.map((source) => (
            <li key={source.label} className={classNames.legendItem}>
              <span style={styles.legendLeft}>
                <span
                  style={{
                    ...styles.swatch,
                    background: source.color,
                  }}
                />
                {source.label}
              </span>
              <span style={styles.legendValue}>{source.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TrafficSources;
