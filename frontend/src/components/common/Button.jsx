import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  ...props
}) => {
  const variantClass = variant === 'icon' ? 'cw-btn-icon' : `cw-btn cw-btn-${variant}`;
  const sizeClass = size === 'sm' ? 'cw-btn-sm' : '';

  return (
    <button
      type={type}
      className={`${variantClass} ${sizeClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="cw-btn-icon-svg" />}
      {children && <span>{children}</span>}
    </button>
  );
};

export default Button;
