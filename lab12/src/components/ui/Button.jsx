import styles from './Button.module.css';

/**
 * Generic button. Every extra prop (onClick, disabled, type, aria-*, ...)
 * is passed straight to the native <button> through ...rest.
 */
function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
