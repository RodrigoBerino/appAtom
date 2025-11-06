"use client";

import React from 'react';
import { CheckboxProps } from './Checkbox.types';
import './Checkbox.styles.css';

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  disabled = false,
  label,
  onChange,
  className = '',
  size = 'medium',
  ...props
}) => {
  const baseClasses = 'atom-checkbox';
  const sizeClass = `atom-checkbox--${size}`;
  const checkedClass = checked ? 'atom-checkbox--checked' : '';
  const disabledClass = disabled ? 'atom-checkbox--disabled' : '';

  const classes = [
    baseClasses,
    sizeClass,
    checkedClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled && onChange) {
      onChange(e);
    }
  };

  return (
    <label className={classes}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        className="atom-checkbox__input"
        {...props}
      />
      <span className="atom-checkbox__box">
        {checked && (
          <svg
            className="atom-checkbox__checkmark"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
              fill="currentColor"
            />
          </svg>
        )}
      </span>
      {label && <span className="atom-checkbox__label">{label}</span>}
    </label>
  );
};

export default Checkbox;

