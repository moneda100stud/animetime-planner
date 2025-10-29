import React from 'react';

interface InputProps {
  id: string;
  label: string;
  type: 'number' | 'text';
  value: number | string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min?: number;
  placeholder?: string;
  readOnly?: boolean; // Added readOnly prop
  autoComplete?: string; // Added autocomplete prop
}

const Input: React.FC<InputProps> = ({ id, label, type, value, onChange, min, placeholder, readOnly, autoComplete }) => {
  return (
    <div className="mt-4">
      <label htmlFor={id} className="block text-gray-300 text-sm font-semibold">
        {label}:
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        min={min}
        placeholder={placeholder}
        readOnly={readOnly} // Apply readOnly
        autoComplete={autoComplete} // Apply autocomplete
        className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
      />
    </div>
  );
};

export default Input;