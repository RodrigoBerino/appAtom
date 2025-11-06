"use client";

import React from 'react';
import { CloseButtonProps } from './CloseButton.types';
import './CloseButton.styles.css';

export const CloseButton: React.FC<CloseButtonProps> = ({
  variant = 'close',
  onClick,
  className = '',
  disabled = false,
  ...props
}) => {
  const baseClasses = 'atom-close-button';
  const variantClass = `atom-close-button--${variant}`;
  const disabledClass = disabled ? 'atom-close-button--disabled' : '';

  const classes = [
    baseClasses,
    variantClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={variant === 'close' ? 'Fechar' : 'Remover'}
      {...props}
    >
      <svg
        className="atom-close-button__icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {variant === 'close' ? (
          <path
            d="M18 6L6 18M6 6l12 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
};

export default CloseButton;

