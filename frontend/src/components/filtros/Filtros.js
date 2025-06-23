import "./Filtros.css";
import { TextField, Button, Box, MenuItem, Select, InputLabel, FormControl } 
from "@mui/material";
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useContext } from "react";
import { AlojamientosContext } from "../../context/AlojamientosProvider";
import { startOfToday } from "date-fns";

export const Filtros = ({ handlerFiltrosChange, filtros }) => {
  const { cargarAlojamientos } = useContext(AlojamientosContext);

  const destinos = ["Buenos Aires", "Córdoba", "Mendoza", "Salta", "Bariloche"];
  const caracteristicas = ["PISCINA", "ESTACIONAMIENTO", "WIFI", "MASCOTAS_PERMITIDAS"];
  // en el back: WIFI,PISCINA,ESTACIONAMIENTO,MASCOTAS_PERMITIDAS

  const handleBuscar = () => {
    console.log("Filtros enviados:", filtros);
    cargarAlojamientos(1, filtros);
  };

  return (
    <>
      <div className="homepage-container">
        <div className="hero-content">
          <h2 className="hero-title">¿A dónde quieres ir?</h2>
        </div>

        <Box className="homepage-box">
          
          {/* SELECT DE DESTINOS */}
        <FormControl sx={{ minWidth: 180 }} size="small"  variant="filled" className="filtro-input">
            <InputLabel id="select-ciudad">Ciudad</InputLabel>
            <Select
              labelId="select-ciudad"
              value={filtros.ciudad || ""}
              //label="Ciudad"
              onChange={(e) => handlerFiltrosChange({ ...filtros, ciudad: e.target.value })}
            >
              {destinos.map((destino) => (
                <MenuItem key={destino} value={destino}>
                  {destino}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* CALENDARIO DE FECHAS */}
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Check-in"
              value={filtros.checkIn || null}
              onChange={(newDate) => handlerFiltrosChange({ ...filtros, checkIn: newDate })}
              minDate={startOfToday()}
              maxDate={filtros.checkOut || undefined} 
              slotProps={{
                textField: {
                  size: "small",
                  variant: "filled",
                  className: "datepicker-field filtro-input"
                }
              }}
            />
            <DatePicker
              label="Check-out"
              value={filtros.checkOut || null}
              onChange={(newDate) => handlerFiltrosChange({ ...filtros, checkOut: newDate })}
              minDate={filtros.checkIn || startOfToday()}
              slotProps={{
                textField: {
                  size: "small",
                  variant: "filled",
                  className: "datepicker-field filtro-input"
                }
              }}
            />
          </LocalizationProvider>

          {/* CAMPO DE PRECIO */}
          <TextField
            label="Precio máximo"
            type="number"
            value={filtros.precioMax || ""}
            onChange={(e) => {
              const raw = e.target.value;
              handlerFiltrosChange({
                ...filtros,
                precioMax: raw === "" ? undefined : Math.max(0, Number(raw))
              });
            }}
            InputProps={{
              className: "datepicker-field",
            }}
            size="small"
            variant="filled"
            className="filtro-input"
          />

          {/* CAMPO DE HUESPEDES */}
          <TextField
            label="Mínimo de huéspedes"
            type="number"
            value={filtros.huespedesMin || ""}
            onChange={(e) => {
              const value = Math.max(0, Number(e.target.value));
              handlerFiltrosChange({ ...filtros, huespedesMin: value });
            }}
            InputProps={{
              className: "datepicker-field",
            }}
            size="small"
            variant="filled"
            className="filtro-input"
          />

          {/* CAMPO DE CARACTERISTICAS DESPLEGABLES */}
          <FormControl sx={{ minWidth: 180 }} size="small" variant="filled" className="filtro-input">
            <InputLabel id="select-caract"> Características </InputLabel>
            <Select
              labelId="select-caract"
              multiple
              value={filtros.caracteristicas || []}
              onChange={(e) => handlerFiltrosChange({
                ...filtros,
                caracteristicas: e.target.value
              })}
              renderValue={(selected) => selected.join(', ')}
            >
              {caracteristicas.map((carac) => (
                <MenuItem key={carac} value={carac}>
                  <input
                    type="checkbox"
                    checked={filtros.caracteristicas?.includes(carac) || false}
                    readOnly
                    style={{ marginRight: 8 }}
                  />
                  {carac}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* BOTÓN DE BÚSQUEDA */}
          <button
            className="search-button"
            type="button"
            onClick={handleBuscar}
          >
            <span className="search-icon">🔍</span> Buscar
          </button>
        </Box>
      </div>
    </>
  );
};
