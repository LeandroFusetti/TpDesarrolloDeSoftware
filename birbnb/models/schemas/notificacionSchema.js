import mongoose from 'mongoose';
import { Notificacion } from '../entities/Notificacion.js';

const notificacionSchema = new mongoose.Schema({

     /*
    constructor(mensaje, usuario) {
        this.mensaje = mensaje;
        this.usuario = usuario;
        this.fechaAlta = new Date();
        this.leida = false;
        this.fechaLeida = new Date();
    }*/

    mensaje: {
        type: String,
        required: true,
        trim: true
    },

    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },

    fechaAlta: {
        type: Date,
        required: true,
    },

    leida: {
        type: Boolean,
        default: false
    },

    fechaLeida: {
        type: Date,
        default: null
    }

    } , { timestamps: true}
);

notificacionSchema.loadClass(Notificacion);

export const NotificacionModel = mongoose.model('Notificacion', notificacionSchema, 'notificaciones');