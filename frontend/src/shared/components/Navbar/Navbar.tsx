import './styles.css';
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <h1 className="navbar__brand">Flux N</h1>

      <nav className="navbar__nav">
        <NavLink 
          to="/notes" 
          className={({ isActive }) => isActive ? "navbar__nav-link navbar__nav-link--active" : "navbar__nav-link"}
        >
          Notes
        </NavLink>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "navbar__nav-link navbar__nav-link--active" : "navbar__nav-link"}
        >
          Favoritos
        </NavLink>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "navbar__nav-link navbar__nav-link--active" : "navbar__nav-link"}
        >
          Grupos
        </NavLink>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "navbar__nav-link navbar__nav-link--active" : "navbar__nav-link"}
        >
          Mi Perfil
        </NavLink>
      </nav>
    </header>
  );
}
