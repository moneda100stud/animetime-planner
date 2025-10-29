import React from 'react';

interface ButtonProps {
  onClick: () => void;
  iconClass: string;
  colorClass: string;
  fullWidth?: boolean;
  label?: string;
}

const Button: React.FC<ButtonProps> = ({ onClick, iconClass, colorClass, fullWidth = false, label }) => {
  return (
    <button
      onClick={onClick}
      className={`${fullWidth ? 'w-full' : 'w-1/5'} px-2 py-2 ${colorClass} text-white font-semibold rounded-md shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-opacity-75 transition-all duration-200 ease-in-out flex items-center justify-center`}
    >
      <i className={`${iconClass} ${label ? 'mr-2' : ''}`}></i>
      {label && <span>{label}</span>}
    </button>
  );
};

export default Button;