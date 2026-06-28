import './styles.css';
import { useState, type ChangeEvent } from 'react';
import type { BaseInputProps } from './BaseInput.types';

export function BaseInput({
  id,
  name,
  label,
  error,
  hint,
  size = 'md',
  fullWidth = true,
  disabled = false,
  required = false,
  showCounter = false,
  value,
  pattern,
  minLength,
  maxLength,
  className = '',
  onChange,
  ...rest
}: BaseInputProps) {
  const inputId = id ?? name;
  const helperText = error ?? hint;

  const classes = [
    'base-input',
    `base-input--${size}`,
    fullWidth && 'base-input--full-width',
    error && 'base-input--error',
    disabled && 'base-input--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const [internalValue, setInternalValue] = useState('');

  const currentValue = String(value ?? internalValue);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;

    setInternalValue(nextValue);
    onChange?.(nextValue);
  }

  return (
    <div className={classes}>
      {label && (
        <label className="base-input__label" htmlFor={inputId}>
          {label}
          {required && <span className="base-input__required">*</span>}
        </label>
      )}

      <input
        {...rest}
        id={inputId}
        name={name}
        className="base-input__field"
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        value={currentValue}
        onChange={handleChange}
      />

      <div className="base-input__footer">
        <div className="base-input__message">
          {error || hint}
        </div>

        {showCounter && maxLength && (
          <span className="base-input__counter">
            {currentValue.length} / {maxLength}
          </span>
        )}
      </div>

      {helperText && (
        <p
          id={`${inputId}-helper`}
          className={
            error ? 'base-input__helper base-input__helper--error' : 'base-input__helper'
          }
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
