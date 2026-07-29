import './styles.css';

import type { AuthPageProps } from "./types";

export function AuthPage({
  title,
  informationTitle,
  informationDescription,
  children,
  informationAction,
}: AuthPageProps) {
  return (
    <section className="auth-page">
      <main className="auth-page__main">
        <h2>{title}</h2>

        {children}
      </main>
      
      <aside className="auth-page__aside">
        <h3 className="aside__title">
          {informationTitle}
        </h3>
        <p className="aside__description">
          {informationDescription}
        </p>
        <div className="aside__action">
          {informationAction}
        </div>
      </aside>
    </section>
  );
}
