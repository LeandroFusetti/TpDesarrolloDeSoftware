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
              <li><a href="/building">Acerca de nosotros</a></li>
              <li><a href="/building">Trabaja con nosotros</a></li>
              <li><a href="/building">Prensa</a></li>
              <li><a href="/building">Inversionistas</a></li>
              <li><a href="/building">Blog</a></li>
            </ul>
          </div>

          {/* Columna 2: Comunidad */}
          <div className="footer-section">
            <h3 className="footer-title">Comunidad</h3>
            <ul className="footer-links">
              <li><a href="/building">Ser anfitrión</a></li>
              <li><a href="/building">Experiencias</a></li>
              <li><a href="/building">Programa de referidos</a></li>
              <li><a href="/building">Centro comunitario</a></li>
              <li><a href="/building">Eventos</a></li>
            </ul>
          </div>

          {/* Columna 3: Soporte */}
          <div className="footer-section">
            <h3 className="footer-title">Soporte</h3>
            <ul className="footer-links">
              <li><a href="/building">Centro de ayuda</a></li>
              <li><a href="/building">Seguridad</a></li>
              <li><a href="/building">Cancelaciones</a></li>
              <li><a href="/building">Accesibilidad</a></li>
              <li><a href="/building">Contacto</a></li>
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
                <span>+54 9 11 59031328</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>Buenos Aires, Argentina</span>
              </div>
            </div>

            {/* Redes sociales */}
            <div className="social-links">
              <a href="/building" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="/building" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="/building" aria-label="Instagram">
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
            <a href="/building">Política de privacidad</a>
            <a href="/building">Términos de servicio</a>
            <a href="/building">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer