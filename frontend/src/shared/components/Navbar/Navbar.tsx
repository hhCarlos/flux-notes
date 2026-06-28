import './styles.css';
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <h1 className="navbar__brand">Flux N</h1>

      <nav className="navbar__nav">
        <NavLink 
          to="/home" 
          className={({ isActive }) => isActive ? "navbar__nav-link navbar__nav-link--active" : "navbar__nav-link"}
        >
          Home
        </NavLink>
        <NavLink 
          to="/notes" 
          className={({ isActive }) => isActive ? "navbar__nav-link navbar__nav-link--active" : "navbar__nav-link"}
        >
          Notes
        </NavLink>
      </nav>
    </header>
  );
}
