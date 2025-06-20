import { useContext, useEffect, useState } from 'react';
import { Spinner } from "react-bootstrap";
import { AlojamientosContext } from '../../context/AlojamientosProvider';
import { Carousel } from '../../components/carousel/Carousel';
import { Filtros } from '../../components/filtros/Filtros';

import './Alojamientos.css';

export const Alojamientos = () => {
  const {currentPageAlojamientos, 
          pageNumber, 
          totalPages, 
          handlePageNumberChange,
          alojamientosLoading,
        cargarAlojamientos} = useContext(AlojamientosContext);
  const [filtros, setFiltros] = useState({})

  const handlerFiltrosChange = (newFiltros) => {
    setFiltros(newFiltros);
  }

  
  return (
    <div className="root">

        <div className="filters">
         <Filtros filtros={filtros} handlerFiltrosChange={handlerFiltrosChange}/>
        </div>

        {alojamientosLoading ? 
          <div className="spinner">
            <Spinner/>
          </div> :
          <Carousel currentPageAlojamientos = {currentPageAlojamientos} 
                    pageNumber = {pageNumber} 
                    handlePageNumberChange = {handlePageNumberChange} 
                    totalPages = {totalPages}
                    cargarAlojamientos={cargarAlojamientos} 
                    filtros={filtros}/>

        }
    </div>  
  )
}