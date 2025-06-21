import "./Filtros.css";
import {
  TextField,
  Button,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from "@mui/material";
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useContext } from "react";
import { AlojamientosContext } from "../../context/AlojamientosProvider";

export const Filtros = ({ handlerFiltrosChange, filtros }) => {
  const { cargarAlojamientos } = useContext(AlojamientosContext);

  const destinos = ["Buenos Aires", "Córdoba", "Mendoza", "Salta", "Bariloche"];

  const handleBuscar = () => {
    cargarAlojamientos(1, filtros);
  };

  return (
    <div className="homepage-container">
      <div className="hero-content">
        <h2 className="hero-title">¿A dónde quieres ir?</h2>
      </div>

      <Box className="homepage-box"
        sx={{
          gap: 2,
          flexWrap: "wrap",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        {/* SELECT DE DESTINOS */}
        <FormControl sx={{ minWidth: 160 }} size="small">
          <InputLabel id="select-destino-label">Destino</InputLabel>
          <Select
            labelId="select-destino-label"
            value={filtros.destino || ""}
            label="Destino"
            onChange={(e) => handlerFiltrosChange({ ...filtros, destino: e.target.value })}
          >
            {destinos.map((destino) => (
              <MenuItem key={destino} value={destino}>{destino}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* CALENDARIO DE FECHAS */}
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Check-in"
            value={filtros.checkIn || null}
            onChange={(newDate) => handlerFiltrosChange({ ...filtros, checkIn: newDate })}
            slotProps={{
              textField: {
                size: "small",
                variant: "filled",
                className: "datepicker-field"
              }
            }}
          />
          <DatePicker
            label="Check-out"
            value={filtros.checkOut || null}
            onChange={(newDate) => handlerFiltrosChange({ ...filtros, checkOut: newDate })}
            slotProps={{
              textField: {
                size: "small",
                variant: "filled",
                className: "datepicker-field"
              }
            }}
          />
        </LocalizationProvider>

        {/* CAMPO DE PRECIO */}
        <TextField
          label="Precio máximo"
          type="number"
          value={filtros.precioMax || ""}
          onChange={(e) => handlerFiltrosChange({ ...filtros, precioMax: e.target.value })}
          InputProps={{
            className: "datepicker-field",
          }}
          size="small"
          variant="filled"
        />

        {/* BOTÓN DE BÚSQUEDA */}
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
