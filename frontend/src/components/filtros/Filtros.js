import "./Filtros.css";
import { TextField, Box, MenuItem, Select, InputLabel, FormControl } 
from "@mui/material";
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useContext, useState } from "react";
import { AlojamientosContext } from "../../context/AlojamientosProvider";
import { startOfToday } from "date-fns";

export const Filtros = ({ handlerFiltrosChange }) => {
  const { cargarAlojamientos, filtrosDisponibles } = useContext(AlojamientosContext);
  const [filtrosTemporales, setFiltrosTemporales] = useState({});

  const handleFiltroChange = (nuevoFiltro) => {
    setFiltrosTemporales(prev => ({ ...prev, ...nuevoFiltro }));
  }; 

  const handleBuscar = () => {
    handlerFiltrosChange(filtrosTemporales); // actualiza el padre
    cargarAlojamientos(1, filtrosTemporales); // busca con los nuevos filtros
  };

  return (
    <>
      <div className="homepage-container">
        <div className="hero-content">
          <h2 className="hero-title">¿A dónde quieres ir?</h2>
        </div>

        <Box className="homepage-box">
          
          {/* SELECT DE CIUDADES */}
        <FormControl sx={{ minWidth: 180 }} size="small"  variant="filled" className="filtro-input">
            <InputLabel id="select-ciudad">Ciudad</InputLabel>
            <Select
              labelId="select-ciudad"
              value={filtrosTemporales.ciudad || ""}
              label="Ciudad"
              onChange={(e) => handleFiltroChange({ciudad: e.target.value })}
            >
              {filtrosDisponibles.ciudades.map((destino) => (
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
              value={filtrosTemporales.checkIn || null}
              onChange={(newDate) => handleFiltroChange({checkIn: newDate })}
              minDate={startOfToday()}
              maxDate={filtrosTemporales.checkOut || undefined} 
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
              value={filtrosTemporales.checkOut || null}
              onChange={(newDate) => handleFiltroChange({checkOut: newDate })}
              minDate={filtrosTemporales.checkIn || startOfToday()}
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
            value={filtrosTemporales.precioMax || ""}
            onChange={(e) => {
              const raw = e.target.value;
              handleFiltroChange({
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
            value={filtrosTemporales.huespedesMin || ""}
            onChange={(e) => {
              const value = Math.max(0, Number(e.target.value));
              handleFiltroChange({huespedesMin: value });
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
              value={filtrosTemporales.caracteristicas || []}
              onChange={(e) => handleFiltroChange({
                caracteristicas: e.target.value
              })}
              renderValue={(selected) => selected.join(', ')}
            >
              {filtrosDisponibles.caracteristicas.map((carac) => (
                <MenuItem key={carac} value={carac}>
                  <input
                    type="checkbox"
                    checked={filtrosTemporales.caracteristicas?.includes(carac) || false}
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
          <button
            className="reset-button"
            type="button"
            onClick={() => {
              setFiltrosTemporales({});
              handlerFiltrosChange({}); /* Si o si esto porque es asincrono */
              cargarAlojamientos(1, {});
            }}
          >
            <span className="reset-icon">❌</span> Limpiar
          </button>
        </Box>
      </div>
    </>
  );
};
