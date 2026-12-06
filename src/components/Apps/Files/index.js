import { filesClassNames as styles } from "./style";

const Files = ({ title, description, name }) => {
  const heading = title || "Files";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Files;
