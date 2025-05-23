import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class CambioEstadoReserva {
    fecha;

    constructor(estado, reserva, usuario) {
        this.fecha = new Date(fecha);
        this.estado = estado;
        this.reserva = reserva;
        this.usuario = usuario;
    }

    cambiarEstadoReserva() {
        if(this.estado === "CONFIRMADA") {
            if (reserva.estaConfirmada()) {
                    throw new ConflictError ("No se puede confirmar una reserva ya que ya esta confirmada")
                }
        
            if (reserva.estaCancelada()) {
                    throw new ConflictError ("No se puede confirmar una reserva ya que esta cancelada")
                }
        
            reserva.confirmarReserva()

            const mensaje = "La reserva fue confirmada con exito por el anfitrion en el alojamiento " + reserva.alojamiento.nombre // Ver si esto no explota, scar el alojamiento de la reserva.

            // Llamar al factory para crear la notificacion
            const notificacion = FactoryNotificacion.crearNotificacionPara(this.usuario, mensaje)
            return notificacion
        } 


        if (this.estado === "CANCELADA") {
           // TODO 
        }
    }
}