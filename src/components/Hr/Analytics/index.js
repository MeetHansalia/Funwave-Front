"use client";

import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { hrAnalyticsClassNames as styles } from "./style";

const HrAnalytics = ({ title, description, name }) => {
  const heading = title || "Analytics";

  return (
    <section className={styles.content}>
      <PageBreadcrumb
        items={[
          { label: "HR", option: "hr-dashboard" },
          { label: heading },
        ]}
        backLabel="Back to HR dashboard"
      />

      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default HrAnalytics;
