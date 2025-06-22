import "./header.css"

const Header = () => {
  const mensaje = "✈️ ¡Bienvenidos a Birbnb! Ofertas especiales disponibles ✈️"
  const velocidad = 10

  return (
    <div className="header-container">
      <header className="header-banner">
        <div
          className="header-message"
          style={{
            animationDuration: `${velocidad}s`,
            "--scroll-width": "100%",
          }}
        >
          {mensaje}
        </div>
      </header>
    </div>
  )
}

export default Header