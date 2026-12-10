"use client";

import { componentRecipesClassNames as styles } from "./style";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";

const ComponentRecipes = ({ title, description, name }) => {
  const heading = title || "Component recipes";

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

export default ComponentRecipes;
