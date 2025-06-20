import "./Filtros.css";
import { TextField, Button, Box } from "@mui/material";
import { useContext } from "react";
import { AlojamientosContext } from "../../context/AlojamientosProvider";
import { useState } from "react";

export const Filtros = ({handlerFiltrosChange, filtros}) => {
  const { setPageNumber, cargarAlojamientos } = useContext(AlojamientosContext);
  const [filtrosTemporal, setFiltroTemporal] = useState(filtros);
  
  const handleBuscar = () => {
    cargarAlojamientos(1, filtros);
  };

  return (
    <div className="homepage-container">
      <div className="hero-content">
        <h2 className="hero-title">¿A dónde quieres ir?</h2>
      </div>

      <Box className="homepage-box" sx={{ gap: 2, flexWrap: "wrap", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div className="filter-item" data-filter="destino">
          <span className="filter-icon">📍</span>
          <span>Destino</span>
        </div>

        <div className="filter-item" data-filter="fechas">
          <span className="filter-icon">📅</span>
          <span>Check-in</span>
        </div>

        <div className="filter-item" data-filter="tipo">
          <span className="filter-icon">📅</span>
          <span>Check-out</span>
        </div>

        <div className="filter-item" data-filter="huespedes">
          <span className="filter-icon">👥</span>
          <span>Huéspedes</span>
        </div>

        <TextField
          label="Precio máximo"
          type="number"
          variant="outlined"
          value={filtrosTemporal.precioMax || ""}
          onChange={e => handlerFiltrosChange({ ...filtrosTemporal, precioMax: e.target.value })}
          size="small"
          sx={{ minWidth: 140, background: "#fafafa", borderRadius: 1 }}
        />

        <Button
          variant="contained"
          color="primary"
          className="search-button"
          sx={{
            minWidth: 120,
            fontWeight: 600,
            borderRadius: 3,
            boxShadow: 2,
            py: 1.2,
            px: 3,
            fontSize: 16,
            textTransform: "none"
          }}
          startIcon={<span className="search-icon">🔍</span>}
          onClick={handleBuscar}
        >
          Buscar
        </Button>
      </Box>
    </div>
  );
};