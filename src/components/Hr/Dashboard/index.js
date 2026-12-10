"use client";

import { useState } from "react";
import {
  hrDashboardClassNames as classNames,
  hrDashboardCss,
  hrDashboardStyles as styles,
} from "./style";

const HrDashboard = ({ title, description, name }) => {
  const [headerEntered, setHeaderEntered] = useState(false);
  const heading = title || "HR Dashboard";
  const headerClassName = headerEntered
    ? `${classNames.header} is-entered`
    : classNames.header;

  const handleHeaderEnterEnd = (event) => {
    if (event.animationName === "hrFadeUp") {
      setHeaderEntered(true);
    }
  };

  return (
    <section className={classNames.content} style={styles.root}>
      <style>{hrDashboardCss}</style>

      <header
        className={headerClassName}
        onAnimationEnd={handleHeaderEnterEnd}
      >
        <h1 style={styles.heading}>{heading}</h1>
        {description ? <p style={styles.copy}>{description}</p> : null}
        {name ? <p style={styles.welcome}>Welcome back, {name}.</p> : null}
      </header>
    </section>
  );
};

export default HrDashboard;
