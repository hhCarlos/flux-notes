import { BaseButton } from '../ui/base-button/BaseButton';
import './styles.css';

import type { ReactNode } from 'react';

type ModalBaseProps = {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  closeOnEsc?: boolean;
  closeOnBackdrop?: boolean;
  onCancel?: () => void;
  onConfirm?: () => void;
  confirmTestId?: string;
  cancelTestId?: string;
};

export function ModalBase({
  isOpen,
  title,
  children,
  closeOnBackdrop = true,
  onCancel,
  onConfirm,
  confirmTestId,
  cancelTestId,
}: ModalBaseProps) {
  if (!isOpen) return null;

  const handleBackdropClick = () => {
    if (closeOnBackdrop) {
      onCancel?.();
    }
  };

  return (
    <div 
      className="modal-base" 
      onClick={handleBackdropClick}
      data-testid="create-note-modal"
    >
      <section
        className="modal-base__panel"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-base__header">
          <h2 className="modal-base__title">{title}</h2>
        </header>

        <div className="modal-base__body">{children}</div>

        <footer className="modal-base__actions">
          {onCancel && (
            <BaseButton variant='error' type="button" onClick={onCancel} data-testid={cancelTestId}>
              Cancelar
            </BaseButton>
          )}

          {onConfirm && (
            <BaseButton type="button" onClick={onConfirm} data-testid={confirmTestId}>
              Confirmar
            </BaseButton>
          )}
        </footer>
      </section>
    </div>
  );
}
