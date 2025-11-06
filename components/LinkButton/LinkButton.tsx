"use client";

import React from 'react';
import { LinkButtonProps } from './LinkButton.types';
import './LinkButton.styles.css';

export const LinkButton: React.FC<LinkButtonProps> = ({
  children,
  disabled = false,
  href,
  onClick,
  className = '',
  ...props
}) => {
  const baseClasses = 'atom-link-button';
  const disabledClass = disabled ? 'atom-link-button--disabled' : '';

  const classes = [
    baseClasses,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={classes}
        onClick={handleClick}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      onClick={handleClick}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};

export default LinkButton;

