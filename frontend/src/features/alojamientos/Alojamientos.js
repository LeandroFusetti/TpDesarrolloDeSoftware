import { useContext, useEffect, useState } from 'react';
import { Spinner } from "react-bootstrap";

import { AlojamientosContext } from '../../context/AlojamientosProvider';
import { Carousel } from '../../components/carousel/Carousel';

import './Alojamientos.css';

export const Alojamientos = () => {
  const {currentPageAlojamientos, 
          pageNumber, 
          totalPages, 
          handlePageNumberChange} = useContext(AlojamientosContext);

  return (
    <div className="root">

        <div className="filters">
          Aca van los filtros de busqueda
        </div>

        {!currentPageAlojamientos.length ? 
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