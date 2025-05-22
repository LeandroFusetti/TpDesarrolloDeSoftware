import { Notificacion } from '../entities/Notificacion.js';
import { NotificacionModel } from '../schemas/notificacionSchema.js';
import {ObjectId} from "mongodb";

// 🔄 Dominio → Documento DB
function toNotiDb(noti) {
    return {
        mensaje: noti.mensaje,
        usuario: noti.usuario,
        fechaAlta: noti.fechaAlta,
        leida: noti.leida,
        fechaLeida: noti.fechaLeida
    };
};

// 🔄 Documento DB → Dominio
function fromNotiDb(notiDB) {
    const noti = new Comanda();
    return new Notificacion(
        notiDB.mensaje,
        notiDB.usuario,
        notiDB.fechaAlta,
        notiDB.leida,
        notiDB.fechaLeida
    );
    return noti;
};

export class notificacionRepository {
    constructor() {
        this.model = NotificacionModel;
    }

    async findAll(filters = {}) {
        const query = {};
        if (filters.leidas !== undefined) {
            query.leida = filters.leidas === 'true';
        }
        if (filters.usuarioId) {
            query.usuario = new ObjectId(filters.usuarioId);
        }
        const notificacionesDB = await this.model.find(query);
        return notificacionesDB
        // return notificacionesDB.map(fromNotiDb);

    }

    //async save()



    /*
    async obtenerNotificaciones(usuarioId) {
        return this.notificaciones.filter(notificacion => notificacion.usuarioId === usuarioId);
    }

    async crearNotificacion(notificacion) {
        this.notificaciones.push(notificacion);
        return notificacion;
    }

    async marcarComoLeida(id) {
        const notificacion = this.notificaciones.find(n => n.id === id);
        if (notificacion) {
            notificacion.leida = true;
            return notificacion;
        }
        throw new Error("Notificación no encontrada");
    }
    */
}