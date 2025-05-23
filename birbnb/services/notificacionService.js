import { Notificacion } from '../models/entities/Notificacion.js';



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
            throw new Error('Notificación no encontrada');
        }

        // iniicio logica de dominio
        notificacion.marcarComoLeida()
        // fin logica de dominio

        const notificacionActualizada = await this.notificacionRepository.save(notificacion);
        return notificacionActualizada
    }



    

}