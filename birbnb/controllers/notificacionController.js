import { Notificacion } from '../models/entities/Notificacion.js';
import { FactoryNotificacion } from '../models/entities/FactoryNotificacion.js';

const aNotificacionRest = (noti) => {
    return {
        id: noti.id || noti._id, // TODO: _id es el atributo que le agrega el loadclass
        mensaje: noti.mensaje,
        usuario: noti.usuarioId || noti.usuario, // TODO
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

    async findAll(req, res, next) {
        try {
            const filters ={
                usuario: req.query.usuario,
                leida: req.query.leida
            }

            // Al no tener un service, no hay ningun tipo de validacion
            const notificaciones = await this.notificacionRepository.findAll(filters);

            res.status(200).json(notificaciones.map(aNotificacionRest));

        } catch (error) {
            next(error);
        }
    }

    async marcarComoLeida (req, res, next) {
        try {
            const notificacionId = req.params.id;
            const notificacion = await this.notificacionService.marcarComoLeida(notificacionId);
            
            res.status(200).json(aNotificacionRest(notificacion));

        } catch (error) {
            next(error);
        }
    }



    crearNotificacion(req, res, next) {
        // por ahora no 
    }

}