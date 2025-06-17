
import { useContext } from "react";
import Layout from "./features/layout/Layout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Alojamientos } from "./features/alojamientos/Alojamientos";
import { AlojamientosContext } from "./context/AlojamientosProvider"
import { AlojamientoDetail } from "./components/alojamientos/AlojamientoDetail";

export const AppRoutes = () => {
  /*
  const {platos, platosLoading} = useContext(PlatosContext);
  const {bebidas} = useContext(BebidasContext);
  */
  const {alojamientosLoading} = useContext(AlojamientosContext);


  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route path="/alojamientos" element={alojamientosLoading ? "Cargando..." : <Alojamientos/>}/>
        <Route path="/alojamientos/:id" element={<AlojamientoDetail/>} />
        {/*  /alojamiento/id  */ } 
        {/*  /reservar  */ } 
      </Route>
    </Routes>
  </BrowserRouter>
}