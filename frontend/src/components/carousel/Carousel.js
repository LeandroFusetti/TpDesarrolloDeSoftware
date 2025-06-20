import React, { useContext } from 'react';
import './Carousel.css'; // Assuming you have a CSS file for styling
import { AlojamientoCard } from '../alojamientos/AlojamientoCard'; // Adjust the import path as necessary
import { AlojamientosContext } from '../../context/AlojamientosProvider'; // Adjust the import path as necessary

export const Carousel = ({filtros}) => {

  const {pageNumber, 
         totalPages, 
         cargarAlojamientos, 
         currentPageAlojamientos} = useContext(AlojamientosContext);

  const handleNextPage = () => {
    if (pageNumber < totalPages) {
      cargarAlojamientos(pageNumber + 1, filtros);
    }
  };

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      cargarAlojamientos(pageNumber - 1, filtros);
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