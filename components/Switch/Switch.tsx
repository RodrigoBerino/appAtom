"use client";

import React from 'react';
import { SwitchProps } from './Switch.types';
import './Switch.styles.css';

export const Switch: React.FC<SwitchProps> = ({
  checked = false,
  disabled = false,
  label,
  onChange,
  className = '',
  size = 'medium',
  ...props
}) => {
  const baseClasses = 'atom-switch';
  const sizeClass = `atom-switch--${size}`;
  const checkedClass = checked ? 'atom-switch--checked' : '';
  const disabledClass = disabled ? 'atom-switch--disabled' : '';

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
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        className="atom-switch__input"
        {...props}
      />
      <span className="atom-switch__track">
        <span className="atom-switch__thumb" />
      </span>
      {label && <span className="atom-switch__label">{label}</span>}
    </label>
  );
};

export default Switch;

