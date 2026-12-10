"use client";

import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { hrPayrollClassNames as styles } from "./style";

const HrPayroll = ({ title, description, name }) => {
  const heading = title || "Payroll";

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

export default HrPayroll;
