// reservationSchema.js
/*import { z } from 'zod'

export const reservationSchema = z.object({
    alojamiento: z.number().int().positive(), // ID entero positivo
    huespedReservador: z.number().int().positive(), // ID entero positivo
    cantHuespedes: z.number().int().positive(),
    rangoFechas: z.object({
        fechaInicio: z.string().refine(str => !isNaN(Date.parse(str)), {
            message: 'fechaInicio no es una fecha válida'
        }),
        fechaFin: z.string().refine(str => !isNaN(Date.parse(str)), {
            message: 'fechaFin no es una fecha válida'
        })
    }).refine(({ fechaInicio, fechaFin }) => {
        return new Date(fechaInicio) < new Date(fechaFin)
    }, {
        message: 'fechaInicio debe ser anterior a fechaFin',
        path: ['fechaInicio']
    })
})
*/
import mongoose from 'mongoose';
import { Reserva } from '../entities/Reserva.js';
import{EstadoReserva} from '../entities/EstadoReserva.js'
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
    estado: {
        type: String,
        enum: Object.values(EstadoReserva),
        default: EstadoReserva.PENDIENTE
    }
});

reservationSchema.loadClass(Reserva);

export const ReservationModel = mongoose.model('Reserva', reservationSchema);
