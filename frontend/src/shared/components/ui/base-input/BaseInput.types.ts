// BaseInput.types.ts
import type { InputHTMLAttributes } from 'react';

export type BaseInputSize = 'sm' | 'md' | 'lg';

export type BaseInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'onChange'
> & {
  label?: string;

  error?: string;
  hint?: string;

  size?: 'sm' | 'md' | 'lg';

  fullWidth?: boolean;

  showCounter?: boolean;

  onChange?: (value: string) => void;
};