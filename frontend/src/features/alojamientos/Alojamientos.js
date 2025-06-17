import { useContext, useEffect, useState } from 'react';
import { Spinner } from "react-bootstrap";
import { AlojamientosContext } from '../../context/AlojamientosProvider';
import { Carousel } from '../../components/carousel/Carousel';

import './Alojamientos.css';

export const Alojamientos = () => {
  const {currentPageAlojamientos, 
          pageNumber, 
          totalPages, 
          handlePageNumberChange,
          alojamientosLoading} = useContext(AlojamientosContext);

  return (
    <div className="root">

        <div className="filters">
          Aca van los filtros de busqueda
        </div>

        {alojamientosLoading ? 
          <div className="spinner">
            pepe
            <Spinner/>
          </div> :
          <Carousel currentPageAlojamientos = {currentPageAlojamientos} 
                    pageNumber = {pageNumber} 
                    handlePageNumberChange = {handlePageNumberChange} 
                    totalPages = {totalPages} />
        }
    </div>  
  )
}