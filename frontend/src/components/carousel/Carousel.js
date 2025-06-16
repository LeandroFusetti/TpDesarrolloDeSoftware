import React from 'react';
import './Carousel.css'; // Assuming you have a CSS file for styling
import { AlojamientoCard } from '../alojamientos/AlojamientoCard'; // Adjust the import path as necessary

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
        {currentPageAlojamientos.map(alojamiento => (
          <div className="carousel-item" key={alojamiento.id}>
            <AlojamientoCard alojamiento={alojamiento} />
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