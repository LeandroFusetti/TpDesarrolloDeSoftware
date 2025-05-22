import mongoose from 'mongoose';
import { RangoFechas } from '../entities/RangoFechas.js';

const rangoFechasSchema = new mongoose.Schema({
  fechaInicio: Date,
  fechaFin: Date
}, { _id: false }); // Omitimos _id porque es embebido

rangoFechasSchema.loadClass(RangoFechas);

export default rangoFechasSchema;