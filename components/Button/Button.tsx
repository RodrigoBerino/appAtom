"use client";

import React from 'react';
import { ButtonProps } from './Button.types';
import './Button.styles.css';

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  state = 'default',
  icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  type = 'button',
  ...props
}) => {
  const baseClasses = 'atom-button';
  const variantClass = `atom-button--${variant}`;
  const sizeClass = `atom-button--${size}`;
  const stateClass = loading ? 'atom-button--load' : `atom-button--${state}`;
  const iconOnlyClass = !children && icon ? 'atom-button--icon-only' : '';
  
  const classes = [
    baseClasses,
    variantClass,
    sizeClass,
    stateClass,
    iconOnlyClass,
    disabled ? 'atom-button--disabled' : '',
    className
  ].filter(Boolean).join(' ');

  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      onClick={onClick}
      {...props}
    >
      {loading && (
        <span className="atom-button__spinner" aria-label="Carregando">
          <svg className="atom-button__spinner-icon" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="32" strokeDashoffset="32">
              <animate attributeName="stroke-dasharray" dur="1s" values="0 32;16 16;0 32;0 32" repeatCount="indefinite" />
              <animate attributeName="stroke-dashoffset" dur="1s" values="0;-16;-32;-32" repeatCount="indefinite" />
            </circle>
          </svg>
        </span>
      )}
      {!loading && icon && iconPosition === 'left' && (
        <span className="atom-button__icon atom-button__icon--left">{icon}</span>
      )}
      {children && <span className="atom-button__text">{children}</span>}
      {!loading && icon && iconPosition === 'right' && (
        <span className="atom-button__icon atom-button__icon--right">{icon}</span>
      )}
    </button>
  );
};

export default Button;

