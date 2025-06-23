
import { useContext } from "react";
import Layout from "./features/layout/Layout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Alojamientos } from "./features/alojamientos/Alojamientos";
import { AlojamientosContext } from "./context/AlojamientosProvider"
import { AlojamientoDetail } from "./features/alojamientoDetail/AlojamientoDetail";
import Building from "./components/building";


export const AppRoutes = () => {

  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
      {/* ESTO HABRIA QUE VERLO BIEN, NO ME PARECE QUE ESTE MUY BUENO ASI...*/}
        <Route index element={<Alojamientos />}/>
        <Route path="/alojamientos" element={ <Alojamientos/>}/>
        <Route path="/alojamientos/:id" element={<AlojamientoDetail/>} />
        <Route path="/building" element={<Building />} />
      </Route>
    </Routes>
  </BrowserRouter>
}