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

        <div className="promotional-banner">
          <div className="banner-content">
            <div className="banner-left">
              <div className="banner-icon">
                <div className="icon-circle">
                  <div className="icon-shape"></div>
                </div>
              </div>
              <div className="banner-text">
                Los socios ahorran desde un 10% en más de 100.000 hoteles en el mundo al iniciar sesión.
              </div>
            </div>
            <div className="banner-right">
              <button className="login-button">Iniciar sesión</button>
            </div>
          </div>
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