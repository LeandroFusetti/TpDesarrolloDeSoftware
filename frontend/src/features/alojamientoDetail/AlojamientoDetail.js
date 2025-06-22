import { useParams } from "react-router-dom";
import { getAlojamientoById } from "../../api/alojamientos.js";
import { useEffect, useState } from "react";
import { Calendar, theme, Card } from "antd";
import { Button } from "antd";
import { LeftOutlined, CheckOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import Spinner from 'react-bootstrap/Spinner';
import dayjs from "dayjs";
import "./AlojamientoDetail.css";

export const AlojamientoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [alojamiento, setAlojamiento] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlojamiento = async () => {
      try {
        const response = await getAlojamientoById(id);
        setAlojamiento(response);
      } catch (err) {
        console.error("Error al cargar alojamiento:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlojamiento();
  }, [id]);

  const { token } = theme.useToken();
  const wrapperStyle = {
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
  };

  const disabledDate = (current) => {
    return current && current < dayjs().startOf("day");
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div className="alojamiento-detail-container">
      {/* header */}
      <div className="header-section">
        <Button 
          className="back-button" 
          shape="circle" 
          icon={<LeftOutlined />} 
          onClick={() => navigate('/')}
        />
        <h1>{alojamiento.nombre}</h1>
      </div>

      {/* galeria de fotos */}
      <div className="gallery-section">
        <div className="main-photo">
          <img src={alojamiento.fotos[0]} alt="Vista principal" />
        </div>
        <div className="secondary-photos">
          {alojamiento.fotos.slice(1, 5).map((foto, index) => (
            <img key={index} src={foto} alt={`Vista ${index + 1}`} />
          ))}
        </div>
      </div>

      {/* caracteristicas*/}
      <Card className="features-card" title="Características del alojamiento">
        <div className="features-grid">
          {alojamiento.caracteristicas.map((caracteristica, index) => (
            <div key={index} className="feature-item">
              <CheckOutlined className="feature-icon" />
              <span>{caracteristica}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* descripcion*/}
      <Card className="description-card" title="Descripción">
        <p>{alojamiento.descripcion}</p>
      </Card>

      {/* reserva y calendarios*/}
      <div className="reservation-section">
        <div className="calendars-container">
          <div className="calendar-wrapper" style={wrapperStyle}>
            <Calendar
              disabledDate={disabledDate}
              fullscreen={false}
            />
          </div>
          <div className="calendar-wrapper" style={wrapperStyle}>
            <Calendar
              disabledDate={disabledDate}
              fullscreen={false}
            />
          </div>
        </div>
        
        <div className="booking-card">
          <div className="price-section">
            <span className="price">${alojamiento.precioPorNoche}</span>
            <span className="price-label">por noche</span>
          </div>
          <Button 
            type="primary" 
            size="large" 
            className="reserve-button"
            block
          >
            Reservar ahora
          </Button>
        </div>
      </div>
    </div>
  );
};