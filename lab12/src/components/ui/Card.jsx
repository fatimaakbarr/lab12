import styles from './Card.module.css';

/**
 * A simple panel. `footer` is a slot prop: it accepts any JSX and is
 * rendered at the bottom only when it is given.
 */
function Card({ title, footer, children, className = '' }) {
  return (
    <section className={`${styles.card} ${className}`.trim()}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.body}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </section>
  );
}

export default Card;
