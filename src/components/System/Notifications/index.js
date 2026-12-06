import { notificationsClassNames as styles } from "./style";

const Notifications = ({ title, description, name }) => {
  const heading = title || "Notifications";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Notifications;
