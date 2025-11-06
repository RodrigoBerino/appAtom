"use client";

import React, { useId, useState } from 'react';
import type { TextFieldProps, TextFieldSize, TextFieldState } from './TextField.types';
import './TextField.styles.css';

const sizeClassMap: Record<TextFieldSize, string> = {
  small: 'textfield-size-small',
  medium: 'textfield-size-medium',
  large: 'textfield-size-large',
};

const stateClass = (state: TextFieldState | undefined, disabled: boolean | undefined) => {
  if (disabled) return 'textfield-state-disabled';
  switch (state) {
    case 'hover':
      return 'textfield-state-hover';
    case 'focused':
      return 'textfield-state-focused';
    case 'error':
      return 'textfield-state-error';
    case 'success':
      return 'textfield-state-success';
    case 'warning':
      return 'textfield-state-warning';
    default:
      return 'textfield-state-default';
  }
};


export function TextField(props: TextFieldProps) {
  const {
    id,
    label,
    helperText,
    errorText,
    successText,
    warningText,
    size = 'medium',
    state,
    leftIcon,
    rightIcon,
    fullWidth,
    className,
    onFocus,
    onBlur,
    disabled,
    ...rest
  } = props;

  const autoId = useId();
  const inputId = id ?? autoId;
  const [isFocused, setIsFocused] = useState(false);

  const resolvedState: TextFieldState | undefined = disabled
    ? 'disabled'
    : state ?? (isFocused ? 'focused' : 'default');

  const rootClasses = [
    'textfield-root',
    sizeClassMap[size],
    stateClass(resolvedState, disabled),
    leftIcon ? 'textfield-has-left' : '',
    rightIcon ? 'textfield-has-right' : '',
    fullWidth ? 'textfield-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const describedByIds: string[] = [];
  if (errorText) describedByIds.push(`${inputId}-error`);
  if (successText) describedByIds.push(`${inputId}-success`);
  if (warningText) describedByIds.push(`${inputId}-warning`);
  if (helperText) describedByIds.push(`${inputId}-helper`);

  return (
    <div className={rootClasses}>
      {label ? (
        <label htmlFor={inputId} className="textfield-label">
          {label}
        </label>
      ) : null}

      <div className="textfield-wrapper">
        {leftIcon ? <span className="textfield-icon-left">{leftIcon}</span> : null}

        <input
          id={inputId}
          className="textfield-input"
          aria-invalid={!!errorText || resolvedState === 'error'}
          aria-describedby={describedByIds.join(' ') || undefined}
          disabled={disabled}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />

        {rightIcon ? <span className="textfield-icon-right">{rightIcon}</span> : null}
      </div>

      {errorText ? (
        <p id={`${inputId}-error`} className="textfield-error">{errorText}</p>
      ) : successText ? (
        <p id={`${inputId}-success`} className="textfield-success">{successText}</p>
      ) : warningText ? (
        <p id={`${inputId}-warning`} className="textfield-warning">{warningText}</p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className="textfield-helper">{helperText}</p>
      ) : null}
    </div>
  );
}

export default TextField;


