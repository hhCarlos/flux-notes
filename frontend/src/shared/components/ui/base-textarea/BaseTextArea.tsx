import './styles.css';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import type { BaseTextAreaProps } from './BaseTextArea.types';

export function BaseTextArea({
  id,
  name,
  label,
  error,
  hint,
  size = 'md',
  fullWidth = true,
  showCounter = false,
  disabled = false,
  required = false,
  value,
  maxLength,
  minLength,
  className = '',
  onChange,
  ...rest
}: BaseTextAreaProps) {
  const [internalValue, setInternalValue] = useState('');

  const inputId = id ?? name;
  const helperText = error ?? hint;
  const currentValue = String(value ?? internalValue);

  const classes = [
    'base-textarea',
    `base-textarea--${size}`,
    fullWidth && 'base-textarea--full-width',
    error && 'base-textarea--error',
    disabled && 'base-textarea--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const nextValue = event.target.value;

    setInternalValue(nextValue);
    onChange?.(nextValue);
  }

  return (
    <div className={classes}>
      {label && (
        <label className="base-textarea__label" htmlFor={inputId}>
          {label}
          {required && <span className="base-textarea__required">*</span>}
        </label>
      )}

      <textarea
        {...rest}
        id={inputId}
        name={name}
        className="base-textarea__field"
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        value={currentValue}
        aria-invalid={Boolean(error)}
        aria-describedby={helperText ? `${inputId}-helper` : undefined}
        onChange={handleChange}
      />

      {(helperText || (showCounter && maxLength)) && (
        <div className="base-textarea__footer">
          <p
            id={`${inputId}-helper`}
            className={
              error
                ? 'base-textarea__message base-textarea__message--error'
                : 'base-textarea__message'
            }
          >
            {helperText}
          </p>

          {showCounter && maxLength && (
            <span className="base-textarea__counter">
              {currentValue.length} / {maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
