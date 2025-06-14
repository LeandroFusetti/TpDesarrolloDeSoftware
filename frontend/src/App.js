import './App.css';
import { getAlojamientos } from './api/alojamientos';

function App() {
  getAlojamientos({}, 1, 4);
  return (

    <div>"hola mundo"</div>
    
    
  );
}

export default App;
