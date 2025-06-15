import { Card } from "react-bootstrap";

export const AlojamientoCard = ({ alojamiento }) => {
  return (
    <Card className ="alojamiento-card">
      <Card.Img variant="top" src={alojamiento.fotos[0]} />
      <Card.Body>
        <Card.Title>{alojamiento.name}</Card.Title>
        {/*<Card.Text>{alojamiento.description}</Card.Text>*/}
        <Card.Text>Precio: ${alojamiento.price}</Card.Text>
      </Card.Body>  
    </Card>
  );
}