import { documentationClassNames as styles } from "./style";

const Documentation = ({ title, description, name }) => {
  const heading = title || "Documentation";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Documentation;
