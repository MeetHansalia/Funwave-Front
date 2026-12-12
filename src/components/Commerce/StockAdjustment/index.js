"use client";

import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { stockAdjustmentClassNames as styles } from "./style";

const StockAdjustment = ({ title, description, name }) => {
  const heading = title || "Stock Adjustment";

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

export default StockAdjustment;
