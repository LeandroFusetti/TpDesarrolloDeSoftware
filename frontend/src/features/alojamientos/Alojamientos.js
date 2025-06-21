import { useContext, useEffect, useState } from 'react';
import { Spinner } from "react-bootstrap";
import { AlojamientosContext } from '../../context/AlojamientosProvider';
import { Carousel } from '../../components/carousel/Carousel';
import { Filtros } from '../../components/filtros/Filtros';
import fondoFiltros from '../../assets/homePageBackground.png';

import './Alojamientos.css';

export const Alojamientos = () => {
  const { alojamientosLoading } = useContext(AlojamientosContext);
  const [filtros, setFiltros] = useState({})

  const handlerFiltrosChange = (newFiltros) => {
    setFiltros(newFiltros);
  }

  return (
    <div className="root">

        <div className="filters" style={{ backgroundImage: `url(${fondoFiltros})` }}>
         <Filtros filtros={filtros} handlerFiltrosChange={handlerFiltrosChange} />
        </div>

        {alojamientosLoading ? 
          <div className="spinner">
            <Spinner/>
          </div> :
          <Carousel filtros={filtros} />

        }
    </div>  
  )
}