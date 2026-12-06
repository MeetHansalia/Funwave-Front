import { calendarClassNames as styles } from "./style";

const Calendar = ({ title, description, name }) => {
  const heading = title || "Calendar";

  return (
    <section className={styles.content}>
      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Calendar;
