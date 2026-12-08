import styles from './Accordion.module.css';

/**
 * A plain container. Its `title` (and optional `badge` / `actions`) props
 * are read by the parent Accordion to build the header.
 */
function AccordionItem({ children }) {
  return <div className={styles.content}>{children}</div>;
}

export default AccordionItem;
