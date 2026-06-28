// BaseTextArea.types.ts
import type { TextareaHTMLAttributes } from 'react';

export type BaseTextAreaSize = 'sm' | 'md' | 'lg';

export type BaseTextAreaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange'
> & {
  label?: string;
  error?: string;
  hint?: string;
  size?: BaseTextAreaSize;
  fullWidth?: boolean;
  showCounter?: boolean;
  onChange?: (value: string) => void;
};
