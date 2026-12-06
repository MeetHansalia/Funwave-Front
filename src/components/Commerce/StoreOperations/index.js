import { storeOperationsClassNames as styles } from "./style";

const StoreOperations = ({ title, description, name }) => {
  const heading = title || "Store operations";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default StoreOperations;
