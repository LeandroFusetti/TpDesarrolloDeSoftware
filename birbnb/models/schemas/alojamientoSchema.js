import mongoose from 'mongoose';
import { Alojamiento } from '../entities/Alojamiento.js';

export const alojamientoSchema = new mongoose.Schema({
    anfitrion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    nombre: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    precioPorNoche: {
        type: Number,
        required: true
    },
    moneda: {
        type: String,
        required: true
    },
    horarioCheckIn: {
        type: String,
        required: true
    },
    horarioCheckOut: {
        type: String,
        required: true
    },
    direccion: {
        calle: { type: String, required: true },
        altura: { type: String, required: true },
        ciudad: { type: String, required: true },
        pais: { type: String, required: true }
    },
    cantHuespedesMax: {
        type: Number,
        required: true
    },
    reservas: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reserva',
        type: String
    }],
    fotos: [{
         type: String
    }],
    caracteristicas: [{
        type: String
    }]
}, {
    timestamps: true
});

alojamientoSchema.loadClass(Alojamiento);
export const AlojamientoModel = mongoose.model('Alojamiento', alojamientoSchema);