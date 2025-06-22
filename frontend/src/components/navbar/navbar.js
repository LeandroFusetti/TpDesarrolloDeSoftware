import "./navbar.css"
import { User, Bell } from "lucide-react"

const Navbar = () => {
  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">

            {/* IZQUIERDA: logo + texto */}
            <div className="navbar-brand">
              <img src="/img/airbnb.png" alt="Logo" className="navbar-logo" />
              <h1 className="navbar-title">Birbnb</h1>
            </div>

            {/* DERECHA: login + notificaciones */}
            <div className="navbar-actions">
              <button className="navbar-icon-btn" aria-label="Iniciar sesión">
                <User className="navbar-icon" />
              </button>
              <button className="navbar-icon-btn" aria-label="Notificaciones">
                <Bell className="navbar-icon" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar