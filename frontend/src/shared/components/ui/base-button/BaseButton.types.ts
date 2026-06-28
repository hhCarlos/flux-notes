// BaseButton.types.ts
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type BaseButtonVariant =
  | 'default'
  | 'transparent'
  | 'success'
  | 'error'
  | 'info'
  | 'warning';

export type BaseButtonSize = 'sm' | 'md' | 'lg';

export type BaseButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: BaseButtonVariant;
  size?: BaseButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
};
