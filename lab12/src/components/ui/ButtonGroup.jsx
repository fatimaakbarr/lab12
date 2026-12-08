import { Children, cloneElement, isValidElement } from 'react';
import styles from './ButtonGroup.module.css';

/**
 * Gives the same size (and optionally the same variant) to every child
 * Button by cloning each child with extra props.
 */
function ButtonGroup({ size = 'md', variant, label, children }) {
  const sharedProps = variant ? { size, variant } : { size };

  return (
    <div className={styles.group} role="group" aria-label={label}>
      {Children.map(children, (child) =>
        isValidElement(child) ? cloneElement(child, sharedProps) : child
      )}
    </div>
  );
}

export default ButtonGroup;
