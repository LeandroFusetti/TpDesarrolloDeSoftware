import React, { useContext } from 'react';
import './Carousel.css'; // Assuming you have a CSS file for styling
import { AlojamientoCard } from '../alojamientos/AlojamientoCard'; // Adjust the import path as necessary
import { AlojamientosContext } from '../../context/AlojamientosProvider'; // Adjust the import path as necessary
import { ChevronLeft, ChevronRight } from "lucide-react"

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
        {currentPageAlojamientos.map((alojamiento) => (
          <AlojamientoCard key={alojamiento.id} alojamiento={alojamiento} />
        ))}
      </div>

      <div className="carousel-controls">
        <button
          className={`carousel-btn carousel-btn-prev ${pageNumber === 1 ? "disabled" : ""}`}
          onClick={handlePreviousPage}
          disabled={pageNumber === 1} /* Non click */
          aria-label="Página anterior"
        >
          <ChevronLeft className="carousel-icon" />
          <span className="carousel-btn-text">Anterior</span>
        </button>

        <div className="carousel-pagination">
          <span className="page-info">
            Página <span className="current-page">{pageNumber}</span> de{" "}
            <span className="total-pages">{totalPages}</span>
          </span>
          <div className="page-dots">
            {Array.from({ length: totalPages }, (_, index) => (
              <div key={index} className={`page-dot ${index + 1 === pageNumber ? "active" : ""}`} />
            ))}
          </div>
        </div>

        <button
          className={`carousel-btn carousel-btn-next ${pageNumber === totalPages ? "disabled" : ""}`}
          onClick={handleNextPage}
          disabled={pageNumber === totalPages}
          aria-label="Página siguiente"
        >
          <span className="carousel-btn-text">Siguiente</span>
          <ChevronRight className="carousel-icon" />
        </button>
      </div>
    </div>
  )
}