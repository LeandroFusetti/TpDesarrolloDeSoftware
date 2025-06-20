import { useParams } from "react-router-dom";
import { getAlojamientoById } from "../../api/alojamientos.js";
import { useEffect } from "react";
import { useState } from "react";
import './AlojamientoDetail.css'
export const AlojamientoDetail = () => {
  const { id } = useParams();
  console.log(id);

  const [alojamiento, setAlojamiento] = useState(null);

  useEffect(() => {
    const fetchAlojamiento = async () => {
      try {
        const response = await getAlojamientoById(id); // Ya recibimos data directamente
        console.log(response);
        setAlojamiento(response);
      } catch (err) {
        console.log("No se pudo cargar el alojamiento");
      }
    };

    fetchAlojamiento();
  }, [id]);

  return alojamiento ? (
    <div className="cardDetail">
      <div className="gallery">
        <div className="main-photo">
          <img src={alojamiento.fotos[0]}></img>
        </div>
        <div className="side-photos">
          
          <img src={alojamiento.fotos[1]}></img>
          <img src={alojamiento.fotos[2]}></img>
          <img src={alojamiento.fotos[3]}></img>
          <img src={alojamiento.fotos[4]}></img>
        </div>
      </div>
      <h1>{alojamiento.nombre}</h1>

      <p>{alojamiento.descripcion}</p>
      <p>Precio por noche: ${alojamiento.precioPorNoche}</p>
    </div>
  ) : (
    <p>cargando...</p>
  );
};
