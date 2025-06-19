
import { useContext } from "react";
import Layout from "./features/layout/Layout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Alojamientos } from "./features/alojamientos/Alojamientos";


export const AppRoutes = () => {

  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route path="/alojamientos" element={<Alojamientos/>}/>
        {/*  /alojamiento/id  */ } 
        {/*  /reservar  */ } 
      </Route>
    </Routes>
  </BrowserRouter>
}