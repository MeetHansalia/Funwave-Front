import { mailClassNames as styles } from "./style";

const Mail = ({ title, description, name }) => {
  const heading = title || "Mail";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Mail;
