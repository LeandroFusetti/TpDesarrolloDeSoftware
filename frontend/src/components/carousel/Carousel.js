import React from 'react';
import './Carousel.css'; // Assuming you have a CSS file for styling

export const Carousel = ({ currentPageAlojamientos, pageNumber, handlePageNumberChange, totalPages }) => {
  const handleNextPage = () => {
    if (pageNumber < totalPages) {
      handlePageNumberChange(pageNumber + 1);
    }
  };

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      handlePageNumberChange(pageNumber - 1);
    }
  };

  return (
    <div className="carousel">
      <div className="carousel-items">
        {currentPageAlojamientos.map((alojamiento, index) => (
          <div key={index} className="carousel-item">
            <img src={alojamiento.fotos?.[0]} alt={alojamiento.nombre} />
            <h3>{alojamiento.nombre}</h3>
            <p>{alojamiento.descripcion}</p>
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button onClick={handlePreviousPage} disabled={pageNumber === 1}>Previous</button>
        <span>Page {pageNumber} of {totalPages}</span>
        <button onClick={handleNextPage} disabled={pageNumber === totalPages}>Next</button>
      </div>
    </div>
  );
}