"use client";

import { usersClassNames as styles } from "./style";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";

const Users = ({ title, description, name }) => {
  const heading = title || "Users";

  return (
    <section className={styles.content}>
      <PageBreadcrumb
        items={[
          { label: "Dashboard", option: "dashboard" },
          { label: heading },
        ]}
        backLabel="Back to dashboard"
      />

      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Users;
