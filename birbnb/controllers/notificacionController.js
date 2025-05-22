import { Notificacion } from '../models/entities/Notificacion.js';
import { FactoryNotificacion } from '../models/entities/FactoryNotificacion.js';

const aNotificacionRest = (noti) => {
    return {
        id: noti.id || noti._id,
        mensaje: noti.mensaje,
        usuarioId: noti.usuarioId || noti.usuario,
        fechaAlta: noti.fechaAlta,
        leida: noti.leida,
        fechaLeida: noti.fechaLeida
    };

};

const deNotificacionRest = (notificacion) => {
    return new Notificacion(
        notificacion.mensaje,
        notificacion.usuarioId, // TODO
        notificacion.fechaAlta,
        notificacion.leida,
        notificacion.fechaLeida
    );
}

export class NotificacionController {
    constructor(notificacionService, notificacionRepository) {
        this.notificacionService = notificacionService;
        this.notificacionRepository = notificacionRepository;
    }

    async obtenerNotificacionesDeUsuario(req, res, next) {
        try {
            const filters ={
                usuarioId: req.params.usuarioId,
                leidas: req.query.leidas
            }

            const notificaciones = await this.notificacionRepository.obtenerNotificacionesDeUsuario(filters);

            res.status(200).json(notificaciones.map(aNotificacionRest));

        } catch (error) {
            next(error);
        }
    }



    crearNotificacion(req, res, next) {
        // por ahora no 
    }

}