import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="app-navbar">
      <Link to="/" className="app-title">Gestor de Tareas</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/tasks">Tareas</Link>
      </div>
    </nav>
  );
}

export default Navbar;
