import { Link } from "react-router-dom";
import "../styles/base/home.scss";

function Home() {
  return (
    <section className="hero">
      <h1>Gestor de Tareas</h1>

      <p>
        Una aplicación moderna para organizar tu trabajo,
        construida con React, Hooks y SCSS.
      </p>

      <div className="hero-actions">
        <Link to="/tasks" className="btn btn-primary">
          Empezar
        </Link>

        <a
          href="https://github.com/tu-usuario/gestor-tareas"
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          Github
        </a>
      </div>
    </section>
  );
}

export default Home;
