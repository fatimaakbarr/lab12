import { useId } from 'react';
import styles from './SearchInput.module.css';

/**
 * Controlled input: it has no state of its own. The parent owns `value`
 * and receives the new text through onChange(newText).
 */
function SearchInput({ value, onChange, label, placeholder = '', type = 'search', ...rest }) {
  const id = useId();

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={styles.input}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        {...rest}
      />
    </div>
  );
}

export default SearchInput;
