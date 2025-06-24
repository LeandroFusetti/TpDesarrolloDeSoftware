import { useParams } from "react-router-dom";
import { getAlojamientoById } from "../../api/alojamientos.js";
import { useEffect, useState } from "react";
import { EnvironmentOutlined, UserOutlined } from '@ant-design/icons';
import { Calendar, theme, Card } from "antd";
import { Button } from "antd";
import { LeftOutlined, CheckOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import Spinner from "react-bootstrap/Spinner";

import dayjs from "dayjs";
import "./AlojamientoDetail.css";

export const AlojamientoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [alojamiento, setAlojamiento] = useState(null);
  const [alojamientoLoading, setAlojamientoLoading] = useState(true);

  useEffect(() => {
    const fetchAlojamiento = async () => {
      try {
        const response = await getAlojamientoById(id);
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
    width: "100%",
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
  };

  const disabledDate = (current) => {
    return current && current < dayjs().startOf("day");
  };

  const toCarrusel = () => {
    navigate(`/alojamientos/`);
  };

  return !alojamientoLoading ? (
    <div className="cardDetail">
      <div className="conteiner-title">
        <Button
          className="back-button"
          shape="circle"
          icon={<LeftOutlined />}
          onClick={toCarrusel}
        />
        <div className="title-info">
          <h1>{alojamiento.nombre}</h1>
          <div className="property-details">
            <span className="text-details"><EnvironmentOutlined />  {alojamiento.direccion.calle} {alojamiento.direccion.altura}, {alojamiento.direccion.ciudad} <UserOutlined /> {alojamiento.cantHuespedesMax} huéspedes</span>
          </div>
        </div>
      </div>

      {/* Galería */}
      <div className="gallery">
        <div className="main-photo">
          <img 
            src={alojamiento.fotos[0] || "https://unsplash.com/es/fotos/una-casa-de-piedra-con-una-escalera-de-caracol-que-conduce-a-ella-qGAbov7V4_A"} 
            alt={alojamiento.nombre} />
        </div>
        <div className="side-photos">
          {Array.from({ length: 4 }).map((_, i) => (
            <img
              key={i}
              src={alojamiento.fotos[i + 1] || "https://unsplash.com/es/fotos/una-casa-de-piedra-con-una-escalera-de-caracol-que-conduce-a-ella-qGAbov7V4_A"}
              alt={`${alojamiento.nombre} ${i + 2}`}
            />
          ))}
        </div>
      </div>

      {/* Info general */}
      <div className="info-section">
        <div className="left-info">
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
        </div>

        <div className="right-info">
          <div className="booking-container">
            <div className="booking-actions">
              <div className="price-display">
                <span className="price-amount">${alojamiento.precioPorNoche}</span>
                <span className="price-text">por noche</span>
              </div>

              <Button type="primary" size="middle" className="book-button">
                Reservar ahora
              </Button>
            </div>
            <div className="calendars-section">
              <div className="calendar-container" style={wrapperStyle}>
                <span className="price-text">Check-in</span>
                <Calendar
                  disabledDate={disabledDate}
                  fullscreen={false}
                />
              </div>
              <div className="calendar-container" style={wrapperStyle}>
                <span className="price-text">Check-out</span>
                <Calendar
                  disabledDate={disabledDate}
                  fullscreen={false}
                />
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  );
};
