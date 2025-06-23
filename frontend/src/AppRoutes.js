
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Alojamientos } from "./features/alojamientos/Alojamientos";
import { AlojamientoDetail } from "./features/alojamientoDetail/AlojamientoDetail";
import Layout from "./features/layout/Layout";
import Building from "./components/building";

export const AppRoutes = () => {

  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Navigate to="/alojamientos" replace />}/>
        <Route path="/alojamientos" element={ <Alojamientos/>}/>
        <Route path="/alojamientos/:id" element={<AlojamientoDetail/>} />
        <Route path="/building" element={<Building />} />
      </Route>
    </Routes>
  </BrowserRouter>
}