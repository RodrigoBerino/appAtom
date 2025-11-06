"use client";

import React from 'react';
import { RadioProps } from './Radio.types';
import './Radio.styles.css';

export const Radio: React.FC<RadioProps> = ({
  checked = false,
  disabled = false,
  label,
  name,
  value,
  onChange,
  className = '',
  size = 'medium',
  ...props
}) => {
  const baseClasses = 'atom-radio';
  const sizeClass = `atom-radio--${size}`;
  const checkedClass = checked ? 'atom-radio--checked' : '';
  const disabledClass = disabled ? 'atom-radio--disabled' : '';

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
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        className="atom-radio__input"
        {...props}
      />
      <span className="atom-radio__circle">
        {checked && <span className="atom-radio__dot" />}
      </span>
      {label && <span className="atom-radio__label">{label}</span>}
    </label>
  );
};

export default Radio;

