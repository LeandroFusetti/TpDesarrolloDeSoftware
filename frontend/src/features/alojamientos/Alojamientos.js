import { useContext, useEffect, useState } from 'react';
import { Spinner } from "react-bootstrap";
import { AlojamientosContext } from '../../context/AlojamientosProvider';
import { Carousel } from '../../components/carousel/Carousel';
import { Filtros } from '../../components/filtros/Filtros';
import fondoFiltros from '../../assets/homePageBackground.png';
import { Banner } from '../../components/banner/banner';
import Skeleton from '@mui/material/Skeleton';
import  CarouselSkeleton  from '../../components/skeletons/carouselSkeleton';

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
  
        <div className="banner-wrapper">
            <Banner />
        </div>

        {/* Maybe un componente? */}
        <h2 className="alojamientos-heading">
          Descubrí nuestros hoteles favoritos
        </h2>

        {alojamientosLoading ? 
          <CarouselSkeleton /> :
          <Carousel filtros={filtros} />
        }

    </div>  
  )
}