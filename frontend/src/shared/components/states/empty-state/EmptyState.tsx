import './styles.css';

import type { ReactNode } from 'react';

type EmptyStateProps = {
  title?: string;
  message?: string;
  icon?: ReactNode;
  action?: ReactNode | (() => ReactNode);
  className?: string;
};

export function EmptyState({
  title = 'No hay elementos',
  message = 'Aún no hay información para mostrar.',
  icon,
  action,
  className = '',
}: EmptyStateProps) {
  const rootClassName = ['empty-state', className].filter(Boolean).join(' ');

  return (
    <section className={rootClassName} role="status" aria-live="polite" data-testid="empty-state-no-notes">
      {icon && <div className="empty-state__icon">{icon}</div>}

      <div className="empty-state__content">
        <h2 className="empty-state__title">{title}</h2>

        {message && <p className="empty-state__message">{message}</p>}
      </div>

      {action && (
        <div className="empty-state__action">
          {typeof action === 'function' ? action() : action}
        </div>
      )}
    </section>
  );
}
