// Reusable Input component
const Input = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  className = '',
  icon,
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-cb-gray-light">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cb-gray">
            {icon}
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            input-field
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-cb-red focus:border-cb-red' : ''}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-cb-red text-xs mt-1">{error}</p>
      )}
    </div>
  );
};

export default Input;
