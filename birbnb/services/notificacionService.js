import { Notificacion } from '../models/entities/Notificacion.js';
import { NotFoundError } from '../errors/AppError.js';



export class NotificacionService {
    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    // marcar como leida una notificacion
    async marcarComoLeida(notificacionId) {
        const notificacion = await this.notificacionRepository.findById(notificacionId); 

        //console.log(notificacion.usuario.nombre);
        //console.log(notificacion.usuario.esFeliz());

        if (!notificacion) {
            throw new NotFoundError('Notificación con id  ' + notificacionId + ' no encontrada');
        }

        // iniicio logica de dominio
        notificacion.marcarComoLeida()
        // fin logica de dominio

        const notificacionActualizada = await this.notificacionRepository.save(notificacion);

        // Aca debe pasar lo mismo quee me pasaba a mi, esta noti hay que hacerle devuelta el find porque no se actualiza en el dominio el atributo de leida. 
        return notificacionActualizada
    }

    async findAll(filtros={}) {
        const notificaciones = await this.notificacionRepository.findAll(filtros);

        return notificaciones;
    }

    

}