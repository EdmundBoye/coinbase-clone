// Reusable Button component
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  fullWidth = false,
}) => {
  const variants = {
    primary: 'bg-cb-blue hover:bg-cb-blue-dark text-white',
    secondary: 'bg-transparent border border-cb-border hover:border-gray-500 text-white',
    outline: 'bg-transparent border border-cb-blue text-cb-blue hover:bg-cb-blue hover:text-white',
    ghost: 'bg-transparent text-cb-gray-light hover:text-white hover:bg-white/5',
    danger: 'bg-cb-red hover:bg-red-700 text-white',
  };

  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-sm',
    lg: 'py-4 px-8 text-base',
    xl: 'py-5 px-10 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        font-semibold rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
