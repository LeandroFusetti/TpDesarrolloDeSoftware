import { Card } from "react-bootstrap";
import './AlojamientoCard.css';

import {useNavigate} from "react-router";

export const AlojamientoCard = ({ alojamiento }) => {
  const navigate = useNavigate()

  const toAlojamientoDetail = () => {
    navigate(`/alojamientos/${alojamiento.id}`);
  }

  return (
    <div className="alojamiento-card" onClick={ toAlojamientoDetail }>
      <div className="alojamiento-img-container">
        <img src={ alojamiento.fotos[0] || "/placeholder.svg"} className="alojamiento-img" alt={alojamiento.nombre} />
      </div>
      <div className="alojamiento-content">
        <h3 className="alojamiento-title">{ alojamiento.nombre }</h3>
        <p className="alojamiento-price">{ alojamiento.precioPorNoche } { alojamiento.moneda } por noche</p>
      </div>
    </div>
  );
};