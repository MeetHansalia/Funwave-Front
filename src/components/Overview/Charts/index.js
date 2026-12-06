import { chartsClassNames as styles } from "./style";

const Charts = ({ title, description, name }) => {
  const heading = title || "Charts";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Charts;
