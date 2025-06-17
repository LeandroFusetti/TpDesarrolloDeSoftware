import mongoose from 'mongoose';
import { Reserva } from '../entities/Reserva.js';
import{ EstadoReserva } from '../entities/EstadoReserva.js'
import { RangoFechas } from '../entities/RangoFechas.js';
import rangoFechasSchema  from './rangoDeFechasSchema.js';

export const reservationSchema = new mongoose.Schema({ 
    fechaAlta: {
        type: Date,
        default: Date.now
    },
    huespedReservador: {
        type: mongoose.Schema.Types.ObjectId,
        //type:String,
        ref: 'Usuario',
        required: true
    },
    cantHuespedes: {
        type: Number,
        required: true
    },
    alojamiento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alojamiento',
        required: true
    },
    rangoFechas: rangoFechasSchema,
    /* 
     {
        
        fechaInicio: {
            type: Date,
            required: true
        },
        fechaFin: {
            type: Date,
            required: true
        }    
    },
    */
    precioPorNoche: {
        type: Number,
        required: true
    },
    /*
    estado: {
        type: String,
        enum: ['CONFIRMADA', 'CANCELADA', 'PENDIENTE'],
        required: true
    }
    */
   estado: {
        type: String,
        enum: Object.values(EstadoReserva),
        default: EstadoReserva.PENDIENTE
    }
} , { timestamps: true} 
);

reservationSchema.loadClass(Reserva);

/*
reservationSchema.virtual('estadoObj')
    .get(function () {
        return EstadoReserva.fromString(this.estado);
    })
    .set(function (nuevoEstadoObj) {
        // Asumimos que la clase tiene un método `.nombre` o similar
        this.estado = nuevoEstadoObj.toString();
    });
*/

export const ReservationModel = mongoose.model('Reserva', reservationSchema);


