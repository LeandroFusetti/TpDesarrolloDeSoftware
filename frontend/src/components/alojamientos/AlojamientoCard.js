import { Card } from "react-bootstrap";
import './AlojamientoCard.css';

import {useNavigate} from "react-router";

export const AlojamientoCard = ({ alojamiento }) => {
  const navigate=useNavigate()

  const toAlojamientoDetail=()=>{
  navigate(`/alojamientos/${alojamiento.id}`);

}
  return (
    <Card className ="alojamiento-card" onClick={toAlojamientoDetail}>
      <Card.Img variant="top" src={alojamiento.fotos[0]} className="alojamiento-img"/>
      <Card.Body>
        <Card.Title>{alojamiento.nombre}</Card.Title>
        <Card.Text>{alojamiento.descripcion}</Card.Text>
        <Card.Text>Precio: ${alojamiento.precioPorNoche}</Card.Text>
      </Card.Body>  
    </Card>
  );
}