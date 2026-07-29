import './styles.css'

import { Link } from "react-router-dom";
import { authLinks } from "./constants";
import type { AuthLinksProps } from "./types";

export function AuthLinks({
  currentPage,
}: AuthLinksProps) {
  const visibleLinks = authLinks.filter(
    (link) => link.id !== currentPage,
  );

  return (
    <nav
      className="auth-links"
      aria-label="Opciones de autentificación"
    >
      {visibleLinks.map((link) => (
        <Link
          key={link.id}
          className="auth-links__link"
          to={link.to}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
