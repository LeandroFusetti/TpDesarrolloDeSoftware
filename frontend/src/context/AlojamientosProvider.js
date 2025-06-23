import {createContext, useEffect, useState} from "react";
import {getAlojamientosFromApi} from "../api/alojamientos";

export const AlojamientosContext = createContext();

export const AlojamientosProvider = ({children}) => {
  const [currentPageAlojamientos, setCurrentPageAlojamientos] = useState([]);
  const [alojamientosLoading, setAlojamientosLoading ] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    cargarAlojamientos()
  },[]);

  const handlePageNumberChange = (newPageNumber) => {
    setPageNumber(newPageNumber);
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function serializarFiltros(filtros) {
    const filtrosSerializados = {
      ...filtros,
      fechaInicio: filtros.checkIn
        ? filtros.checkIn.toISOString().slice(0, 10)
        : undefined,
      fechaFin: filtros.checkOut
        ? filtros.checkOut.toISOString().slice(0, 10)
        : undefined,
      caractEspecial: filtros.caracteristicas && filtros.caracteristicas.length > 0
        ? filtros.caracteristicas.join(",")
        : undefined,
    };


    delete filtrosSerializados.checkIn;
    delete filtrosSerializados.checkOut;

    return filtrosSerializados
  }

  const cargarAlojamientos = async (page = pageNumber, filtros = {}) => {
    try {
      
      console.log("Cargando alojamientos con filtros:", filtros, "página:", page);
      setAlojamientosLoading(true);
      handlePageNumberChange(page); 
      await sleep(500);
      const filtrosSerializados = serializarFiltros(filtros);
      const data = await getAlojamientosFromApi(filtrosSerializados, page);
      setCurrentPageAlojamientos(data.data || []);
      setTotalPages(data.totalPages || 1 );
    } catch (error) {
      console.error("Error al cargar los alojamientos:", error);
    } finally {
      setAlojamientosLoading(false);
    }
  };

  return (
    <AlojamientosContext.Provider value={{
      currentPageAlojamientos,
      alojamientosLoading,
      pageNumber,
      totalPages,
      handlePageNumberChange,
      setPageNumber,
      cargarAlojamientos
    }}>
      {children}
    </AlojamientosContext.Provider>
  );
}

