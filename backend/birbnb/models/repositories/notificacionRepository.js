import { NotificacionModel } from '../schemas/notificacionSchema.js';
//import {ObjectId} from "mongodb";

export class notificacionRepository {
    constructor() {
        this.model = NotificacionModel;
    }

    async findAll(filters = {}) {
        const query = {};
        if (filters.leida !== undefined) {
            query.leida = filters.leida === 'true';
        }

        if (filters.usuario) {
            query.usuario = filters.usuario;
        }

        const notificacionesDB = await this.model.find(query); // populate("usuario"); ??
        return notificacionesDB
        // return notificacionesDB.map(fromNotiDb);

    }

    // Guardar una nueva notificacion
    async save(notificacion) {
        const nuevaNotificacion = new this.model(notificacion);
        const notificacionGuardada = await nuevaNotificacion.save();
        return await notificacionGuardada.populate("usuario");
    }

    // Actualizar una notificacion existente
    async update(notificacion) {
        const notificacionActualizada = await this.model.findByIdAndUpdate(
            notificacion.id,
            notificacion,
            { new: true } // para que devuelva el documento actualizado
        );
        return notificacionActualizada.populate("usuario");
    }

    async findById(notificacionID) {
        return await this.model.findById(notificacionID)
        .populate("usuario");
    }
}

/*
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
};*/