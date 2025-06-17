import {createContext, useEffect, useState} from "react";
import {getAlojamientosFromApi} from "../api/alojamientos";

export const AlojamientosContext = createContext();

export const AlojamientosProvider = ({children}) => {
  /*const [alojamientos, setAlojamientos] = useState([]);*/
  const [currentPageAlojamientos, setCurrentPageAlojamientos] = useState([]);
  const [alojamientosLoading, setAlojamientosLoading ] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [filtros, setFiltros] = useState({})
  //const [pageSize, setPageSize] = useState(8);

  useEffect(() => {
    cargarAlojamientos();
  }, [pageNumber]);

  const handlePageNumberChange = (newPageNumber) => {
    setPageNumber(newPageNumber);
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  const cargarAlojamientos = async () => {
    try {
      setAlojamientosLoading(true);
      await sleep(100);
      const data = await getAlojamientosFromApi(filtros, pageNumber);
      setCurrentPageAlojamientos(data.data || []);
      setTotalPages(data.totalPages || 1 );
      //setPageSize(data.pageSize);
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
      //pageSize,
      handlePageNumberChange,
      setPageNumber,
      filtros,
      setFiltros,
      cargarAlojamientos
    }}>
      {children}
    </AlojamientosContext.Provider>
  );
}