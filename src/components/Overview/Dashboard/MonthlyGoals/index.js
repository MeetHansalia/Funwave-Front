"use client";

import { useState } from "react";
import { MONTHLY_GOALS } from "@/utils/staticData";
import { MONTHLY_GOALS_SUBTITLE } from "@/utils/variables";
import {
  monthlyGoalsClassNames as classNames,
  monthlyGoalsCss,
  monthlyGoalsStyles as styles,
} from "./style";

const MonthlyGoals = () => {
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
      <style>{monthlyGoalsCss}</style>
      <h2 style={styles.title}>Monthly Goals</h2>
      <p style={styles.subtitle}>{MONTHLY_GOALS_SUBTITLE}</p>

      <div style={styles.list}>
        {MONTHLY_GOALS.map((goal, index) => (
          <div key={goal.label} className={classNames.item} style={styles.item}>
            <div style={styles.row}>
              <p style={styles.label}>{goal.label}</p>
              <p style={{ ...styles.percent, color: goal.color }}>
                {goal.percent}%
              </p>
            </div>

            <div style={styles.track} aria-hidden="true">
              <div
                className={classNames.fill}
                style={{
                  width: `${goal.percent}%`,
                  background: goal.color,
                  animationDelay: `${0.5 + index * 0.1}s`,
                }}
              />
            </div>

            <div style={styles.meta}>
              <span>{goal.current}</span>
              <span>Target: {goal.target}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MonthlyGoals;
