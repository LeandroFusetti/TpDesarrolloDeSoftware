import { Card } from "react-bootstrap";
import './AlojamientoCard.css';

export const AlojamientoCard = ({ alojamiento }) => {
  return (
    <Card className ="alojamiento-card">
      <Card.Img variant="top" src={alojamiento.fotos[0]} className="alojamiento-img"/>
      <Card.Body>
        <Card.Title>{alojamiento.nombre}</Card.Title>
        <Card.Text>{alojamiento.descripcion}</Card.Text>
        <Card.Text>Precio: ${alojamiento.precioPorNoche}</Card.Text>
      </Card.Body>  
    </Card>
  );
}