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
          alojamientosLoading} = useContext(AlojamientosContext);

  return (
    <div className="root">

        <div className="filters">
         <Filtros/>
        </div>

        {alojamientosLoading ? 
          <div className="spinner">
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