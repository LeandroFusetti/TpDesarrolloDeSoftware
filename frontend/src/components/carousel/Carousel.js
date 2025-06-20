import React from 'react';
import './Carousel.css'; // Assuming you have a CSS file for styling
import { AlojamientoCard } from '../alojamientos/AlojamientoCard'; // Adjust the import path as necessary


export const Carousel = ({ filtros,cargarAlojamientos,currentPageAlojamientos, pageNumber, handlePageNumberChange, totalPages }) => {
  const handleNextPage = () => {
    if (pageNumber < totalPages) {
      handlePageNumberChange(pageNumber + 1);
      cargarAlojamientos(filtros);
    }
  };

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      handlePageNumberChange(pageNumber - 1);
      cargarAlojamientos(filtros);
    }
  };

  return (
    <div className="carousel">
      <div className="carousel-items">
        {currentPageAlojamientos.map(alojamiento => (
            <AlojamientoCard alojamiento={alojamiento} />
        ))}
      </div>
      {/** ToDo:  */}
      <div className="carousel-controls">
        <button onClick={handlePreviousPage} disabled={pageNumber === 1}>Previous</button>
        <span>Page {pageNumber} of {totalPages}</span>
        <button onClick={handleNextPage} disabled={pageNumber === totalPages}>Next</button>
      </div>
    </div>
  );
}