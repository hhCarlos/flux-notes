import type { ReactNode } from 'react';

export type ModalBaseProps = {
  isOpen: boolean;
  title: string;
  children: ReactNode;

  confirmText?: string;
  cancelText?: string;

  closeOnEsc?: boolean;
  closeOnBackdrop?: boolean;

  onConfirm?: () => void;
  onCancel?: () => void;

  isConfirmDisabled?: boolean;
  isLoading?: boolean;
};
