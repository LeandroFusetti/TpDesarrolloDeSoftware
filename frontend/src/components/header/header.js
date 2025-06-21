import './header.css'; 
import React from 'react';

const Header = () => {
  const mensaje = "✈️ ¡Bienvenidos a Birbnb! Ofertas especiales disponibles ✈️";
  const velocidad = 15;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="shadow-md overflow-hidden relative">
        <div
          className="whitespace-nowrap py-3 text-lg font-semibold text-blue-600 inline-block animate-scroll"
          style={{
            animationDuration: `${velocidad}s`,
            "--scroll-width": "100%",
          }}
        >
          {mensaje}
        </div>
      </header>
    </div>
  );
};

export default Header;