
import Layout from "./features/layout/Layout";
import { BrowserRouter, Routes, Route } from "react-router-dom";


export const AppRoutes = () => {
  /*
  const {platos, platosLoading} = useContext(PlatosContext);
  const {bebidas} = useContext(BebidasContext);
  */

  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        
        <Route path="/alojamiento/id"/>
        <Route path="/reservar"/>
      </Route>
    </Routes>
  </BrowserRouter>
}