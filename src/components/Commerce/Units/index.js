"use client";

import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { unitsClassNames as styles } from "./style";

const Units = ({ title, description, name }) => {
  const heading = title || "Units";

  return (
    <section className={styles.content}>
      <PageBreadcrumb
        items={[
          { label: "Inventory", option: "products" },
          { label: heading },
        ]}
        backLabel="Back to products"
      />

      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Units;
