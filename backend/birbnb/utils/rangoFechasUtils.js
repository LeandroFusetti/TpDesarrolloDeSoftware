import { RangoFechas } from "../models/entities/RangoFechas.js";

export function crearRangoFechasDesdeStrings(fechaInicioStr, fechaFinStr) {
    return new RangoFechas(new Date(fechaInicioStr), new Date(fechaFinStr));
}
