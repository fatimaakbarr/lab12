import { Children, isValidElement, useState } from 'react';
import styles from './Accordion.module.css';

/**
 * Reads the props of its AccordionItem children (child.props.title, ...)
 * to build one header button per item. Only the open item is rendered.
 */
function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  const items = Children.toArray(children).filter(isValidElement);

  function toggle(index) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <div className={styles.accordion}>
      {items.map((child, index) => {
        const isOpen = openIndex === index;
        const { title, badge, actions } = child.props;

        return (
          <div key={child.key} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <div className={styles.headerRow}>
              <button
                type="button"
                className={styles.header}
                aria-expanded={isOpen}
                onClick={() => toggle(index)}
              >
                <span className={styles.chevron} aria-hidden="true">
                  ▸
                </span>
                <span className={styles.title}>{title}</span>
                {badge && <span className={styles.badge}>{badge}</span>}
              </button>
              {actions && <div className={styles.actions}>{actions}</div>}
            </div>
            {isOpen && child}
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
