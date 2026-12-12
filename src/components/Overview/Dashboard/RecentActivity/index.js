"use client";

import { useState } from "react";
import { RECENT_ACTIVITY } from "@/utils/staticData";
import { RECENT_ACTIVITY_SUBTITLE } from "@/utils/variables";
import { ACTIVITY_ICONS } from "./icons";
import {
  recentActivityClassNames as classNames,
  recentActivityCss,
  recentActivityStyles as styles,
} from "./style";

const ExternalLinkIcon = () => {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 7h10v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 17 17 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const RecentActivity = () => {
  const [entered, setEntered] = useState(false);
  const cardClassName = entered
    ? `${classNames.card} is-entered`
    : classNames.card;

  const handleEnterEnd = (event) => {
    if (event.animationName === "odFadeUp") {
      setEntered(true);
    }
  };

  return (
    <section className={cardClassName} onAnimationEnd={handleEnterEnd}>
      <style>{recentActivityCss}</style>

      <div style={styles.header}>
        <div style={styles.titleBlock}>
          <h2 style={styles.title}>Recent Activity</h2>
          <p style={styles.subtitle}>{RECENT_ACTIVITY_SUBTITLE}</p>
        </div>
        <a className={classNames.link} href="#activity">
          View all
          <ExternalLinkIcon />
        </a>
      </div>

      <ul style={styles.list}>
        {RECENT_ACTIVITY.map((item) => {
          const Icon = ACTIVITY_ICONS[item.icon] || ACTIVITY_ICONS.cart;

          return (
            <li key={item.id} className={classNames.item}>
              <span
                className={classNames.icon}
                style={{
                  background: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                  borderColor: `color-mix(in srgb, ${item.color} 28%, transparent)`,
                  color: item.color,
                }}
              >
                <Icon color={item.color} />
              </span>
              <div style={styles.itemBody}>
                <p style={styles.itemTitle}>{item.title}</p>
                <p style={styles.itemDetail}>{item.detail}</p>
                <p style={styles.itemTime}>{item.time}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default RecentActivity;
