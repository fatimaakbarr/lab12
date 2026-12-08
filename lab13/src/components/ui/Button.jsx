/** Generic button: variant = primary | secondary | danger | ghost, size = sm | md. */
function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }) {
  return (
    <button type="button" className={`btn btn-${variant} btn-${size} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}

export default Button;
