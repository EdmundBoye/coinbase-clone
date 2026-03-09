// Reusable Card component
const Card = ({ children, className = '', hoverable = false, padding = 'p-6' }) => {
  return (
    <div
      className={`
        bg-cb-dark-2 border border-cb-border rounded-2xl
        ${padding}
        ${hoverable ? 'hover-lift cursor-pointer hover:border-gray-600 transition-colors' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
