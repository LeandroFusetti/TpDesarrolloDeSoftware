import { useParams } from "react-router-dom";
import { getAlojamientoById } from "../../api/alojamientos.js";
import { useEffect } from "react";
import { useState } from "react";

import { Calendar, theme, Card, Tag, Divider } from "antd";
import { Button } from "antd";
import { LeftOutlined,StarFilled, CheckOutlined } from "@ant-design/icons";
import {useNavigate} from "react-router";
import Spinner from 'react-bootstrap/Spinner';

import dayjs from "dayjs";
import "./AlojamientoDetail.css";
export const AlojamientoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [alojamiento, setAlojamiento] = useState(null);
  const [alojamientoLoading, setAlojamientoLoading ] = useState(true);
  useEffect(() => {
    const fetchAlojamiento = async () => {
      try {
        const response = await getAlojamientoById(id); // Ya recibimos data directamente
        console.log(response);
        setAlojamiento(response);
        setAlojamientoLoading(false);
      } catch (err) {
        console.log("No se pudo cargar el alojamiento");
      }
    };

    fetchAlojamiento();
  }, [id]);

  const { token } = theme.useToken();
  const wrapperStyle = {
    width: 300,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
  };

  const onPanelChange = (value, mode) => {
    console.log(value.format("YYYY-MM-DD"), mode);
  };

  const disabledDate = (current) => {
    return current && current < dayjs().startOf("day");
  };

  const toCarrusel=()=>{
  navigate(`/alojamientos/`);
  }

  return !alojamientoLoading ? (
    <div className="cardDetail">
      <div className="conteiner-title">
      <Button className="back-button" shape="circle" icon={<LeftOutlined />} onClick={toCarrusel}/>
      <h1>{alojamiento.nombre}</h1>
      </div>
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
      
      {/* Sección de descripción */}
      <Card className="description-card" title="Descripción">
        <p>{alojamiento.descripcion}</p>
      </Card>

      <Card className="features-card" title="Características del alojamiento">
        <div className="features-grid">
          {alojamiento.caracteristicas.map((servicio, index) => (
            <div key={index} className="feature-item">
              <CheckOutlined className="feature-icon" />
              <span>{servicio}</span>
            </div>
          ))}
        </div>
      </Card>

      


<div className="booking-container">
  {/* Sección de calendarios */}
  <div className="calendars-section">
    <div className="calendar-container" style={wrapperStyle}>
      <Calendar
        disabledDate={disabledDate}
        fullscreen={false}
        onPanelChange={onPanelChange}
      />
    </div>
    <div className="calendar-container" style={wrapperStyle}>
      <Calendar
        disabledDate={disabledDate}
        fullscreen={false}
        onPanelChange={onPanelChange}
      />
    </div>
  </div>

  {/* Sección de precio y botón */}
  <div className="booking-actions">
    <div className="price-display">
      <span className="price-amount">${alojamiento.precioPorNoche}</span>
      
    <span className="price-text">por noche</span>
    </div>
    
    <Button 
      type="primary" 
      size="large" 
      className="book-button"
    >
      Reservar ahora
    </Button>
  </div>
</div>

    </div>
  ) : (
    <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  );
}

