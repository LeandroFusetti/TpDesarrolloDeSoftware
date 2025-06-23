import "./navbar.css"
import { User, Bell } from "lucide-react"
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">

            {/* IZQUIERDA: logo + texto */}
           <Link to="/" className="navbar-brand" style={{ textDecoration: "none", color: "inherit" }}>
              <img src="/img/airbnb.png" alt="Logo" className="navbar-logo" />
              <h1 className="navbar-title">Birbnb</h1>
            </Link>

            {/* DERECHA: login + notificaciones */}
            <div className="navbar-actions">
              <Link to="/building" aria-label="Iniciar sesión">
                <button className="navbar-icon-btn">
                  <User className="navbar-icon" />
                </button>
              </Link>
              <Link to="/building" aria-label="Notificaciones">
                <button className="navbar-icon-btn">
                  <Bell className="navbar-icon" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar