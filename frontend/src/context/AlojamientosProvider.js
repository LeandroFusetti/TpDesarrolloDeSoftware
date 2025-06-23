import {createContext, useEffect, useState} from "react";
import {getAlojamientosFromApi, getFiltrosDisponibles} from "../api/alojamientos";

export const AlojamientosContext = createContext();

export const AlojamientosProvider = ({children}) => {
  const [currentPageAlojamientos, setCurrentPageAlojamientos] = useState([]);
  const [alojamientosLoading, setAlojamientosLoading ] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [filtrosDisponibles, setFiltrosDisponibles] = useState({
    ciudades: [],
    caracteristicas: [],
    monedas: []
  });

  useEffect(() => {
    cargarAlojamientos();
    cargarFiltrosDisponibles();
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

    // Elimina keys vacías, undefined, null o arrays vacíos
    Object.keys(filtrosSerializados).forEach(key => {
      const v = filtrosSerializados[key];
      if (
        v === undefined ||
        v === null ||
        v === "" ||
        (Array.isArray(v) && v.length === 0)
      ) {
        delete filtrosSerializados[key];
      }
    });

    return filtrosSerializados
  }

  const cargarFiltrosDisponibles = async () => {
    try {
      const data = await getFiltrosDisponibles();
      setFiltrosDisponibles(data);
    } catch (error) {
      console.error("Error al cargar los filtros disponibles:", error);
    }
  };

  const cargarAlojamientos = async (page = pageNumber, filtros = {}) => {
    try {
      
      console.log("Cargando alojamientos con filtros:", filtros, "página:", page);
      setAlojamientosLoading(true);
      handlePageNumberChange(page); 
      await sleep(500);
      const filtrosSerializados = serializarFiltros(filtros);
      console.log("Filtros enviados a la API:", filtrosSerializados); // <-- AGREGÁ ESTO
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
      cargarAlojamientos,
      filtrosDisponibles
    }}>
      {children}
    </AlojamientosContext.Provider>
  );
}

