import type { BaseButtonProps } from './BaseButton.types';
import './styles.css';

export function BaseButton({
  children,
  variant = 'default',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  disabled,
  className = '',
  type = 'button',
  ...rest
}: BaseButtonProps) {
  const classes = [
    'base-button',
    `base-button--${variant}`,
    `base-button--${size}`,
    fullWidth && 'base-button--full-width',
    isLoading && 'base-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      data-testid="base-button"
      {...rest}
    >
      <span className="base-button__content">
        {isLoading ? 'Cargando...' : children}
      </span>
    </button>
  );
}
