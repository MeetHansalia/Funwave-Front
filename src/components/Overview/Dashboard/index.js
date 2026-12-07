"use client";

import { useState } from "react";
import { DASHBOARD_STATS } from "@/constants/dashboard";
import MonthlyGoals from "./MonthlyGoals";
import OverviewChart from "./OverviewChart";
import RecentActivity from "./RecentActivity";
import RecentOrders from "./RecentOrders";
import StatCard from "./StatCard";
import TrafficSources from "./TrafficSources";
import {
  dashboardClassNames as classNames,
  dashboardCss,
  dashboardStyles as styles,
} from "./style";

const Dashboard = ({ title, description, name }) => {
  const [headerEntered, setHeaderEntered] = useState(false);
  const heading = title || "Dashboard";
  const headerClassName = headerEntered
    ? `${classNames.header} is-entered`
    : classNames.header;

  const handleHeaderEnterEnd = (event) => {
    if (event.animationName === "odFadeUp") {
      setHeaderEntered(true);
    }
  };

  return (
    <section className={classNames.content} style={styles.root}>
      <style>{dashboardCss}</style>

      <header
        className={headerClassName}
        onAnimationEnd={handleHeaderEnterEnd}
      >
        <h1 style={styles.heading}>{heading}</h1>
        {description ? <p style={styles.copy}>{description}</p> : null}
        {name ? <p style={styles.welcome}>Welcome back, {name}.</p> : null}
      </header>

      <div className={classNames.statsGrid} style={styles.statsGrid}>
        {DASHBOARD_STATS.map((stat, index) => (
          <StatCard key={stat.id} {...stat} index={index} />
        ))}
      </div>

      <div className={classNames.lowerGrid} style={styles.lowerGrid}>
        <OverviewChart />
        <div className={classNames.sideColumn} style={styles.sideColumn}>
          <TrafficSources />
          <MonthlyGoals />
        </div>
      </div>

      <div className={classNames.bottomGrid} style={styles.bottomGrid}>
        <RecentOrders />
        <RecentActivity />
      </div>
    </section>
  );
};

export default Dashboard;
