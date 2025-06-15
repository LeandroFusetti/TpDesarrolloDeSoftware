import './App.css';
import { getAlojamientos } from './api/alojamientos';

function App() {
  
  getAlojamientos({precioMax: 1500, caractEspecial: "PISCINA,ESTACIONAMIENTO"}, 1, 8);
  
  return (

    <div>"hola mundo"</div>
    
    
  );
}

export default App;
