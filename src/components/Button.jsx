/**
 * Reusable button.
 * variant: 'primary' | 'outline' | 'ghost'
 * Spread any extra props (onClick, type, etc.) through.
 */
function Button({ children, variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center px-6 py-3 rounded-full font-medium text-sm transition-colors duration-200 focus-visible:outline-none';

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    outline: 'border border-primary text-primary hover:bg-primary-light',
    ghost: 'text-primary hover:bg-primary-light',
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
