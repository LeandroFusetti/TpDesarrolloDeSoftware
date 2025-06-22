import "./footer.css"
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Columna 1: Sobre Birbnb */}
          <div className="footer-section">
            <h3 className="footer-title">Birbnb</h3>
            <ul className="footer-links">
              <li>
                <a href="/about">Acerca de nosotros</a>
              </li>
              <li>
                <a href="/careers">Trabaja con nosotros</a>
              </li>
              <li>
                <a href="/press">Prensa</a>
              </li>
              <li>
                <a href="/investors">Inversionistas</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
            </ul>
          </div>

          {/* Columna 2: Comunidad */}
          <div className="footer-section">
            <h3 className="footer-title">Comunidad</h3>
            <ul className="footer-links">
              <li>
                <a href="/host">Ser anfitrión</a>
              </li>
              <li>
                <a href="/experiences">Experiencias</a>
              </li>
              <li>
                <a href="/referrals">Programa de referidos</a>
              </li>
              <li>
                <a href="/community">Centro comunitario</a>
              </li>
              <li>
                <a href="/events">Eventos</a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Soporte */}
          <div className="footer-section">
            <h3 className="footer-title">Soporte</h3>
            <ul className="footer-links">
              <li>
                <a href="/help">Centro de ayuda</a>
              </li>
              <li>
                <a href="/safety">Seguridad</a>
              </li>
              <li>
                <a href="/cancellation">Cancelaciones</a>
              </li>
              <li>
                <a href="/disability">Accesibilidad</a>
              </li>
              <li>
                <a href="/contact">Contacto</a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div className="footer-section">
            <h3 className="footer-title">Contacto</h3>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <span>info@birbnb.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+56 9 1234 5678</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>Santiago, Chile</span>
              </div>
            </div>

            {/* Redes sociales */}
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="footer-divider"></div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p>&copy; {new Date().getFullYear()} Birbnb. Todos los derechos reservados.</p>
          </div>
          <div className="footer-bottom-right">
            <a href="/privacy">Política de privacidad</a>
            <a href="/terms">Términos de servicio</a>
            <a href="/cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
