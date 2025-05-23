import { FactoryNotificacion } from "./FactoryNotificacion.js";
import { ConflictError } from "../../errors/AppError.js";
export class CambioEstadoReserva {
    fecha;

    constructor(estado, reserva, usuario) {
        this.fecha = new Date();
        this.estado = estado;
        this.reserva = reserva;
        this.usuario = usuario;
    }

    cambiarEstadoReserva() {

        if (reserva.pasoFechaInicial()) {
            throw new ConflictError ("No se puede cancelar una reserva que ya ha pasado la fecha de inicio")
        }

        if(this.estado === "CONFIRMADA") {
           console.log("entra por confirmada");
           
            
            if (this.reserva.estaConfirmada()) {
                    throw new ConflictError ("No se puede confirmar una reserva ya que ya esta confirmada")
                }
        
            if (this.reserva.estaCancelada()) {
                    throw new ConflictError ("No se puede confirmar una reserva ya que esta cancelada")
                }
        
            this.reserva.confirmarReserva()
            
            const mensaje = "La reserva fue confirmada con exito por el anfitrion en el alojamiento " + this.reserva.alojamiento.nombre // Ver si esto no explota, scar el alojamiento de la reserva.
            
                
            // Llamar al factory para crear la notificacion
            const notificacion = FactoryNotificacion.crearNotificacionPara(this.usuario, mensaje)
            
           
            
            
            return notificacion
        } 


        if (this.estado === "CANCELADA") {
            
           
           if (this.reserva.estaCancelada()) {
                    throw new ConflictError ("No se puede cancelar una reserva ya que ya esta cancelada")
                }
            console.log("entra por cancelada");
           console.log(this.reserva);
                
            this.reserva.cancelarReserva()
            const mensaje = "La reserva fue cancelada con exito por el usuario" // Ver si esto no explota, scar el alojamiento de la reserva.
            
                
            // Llamar al factory para crear la notificacion
            const notificacion = FactoryNotificacion.crearNotificacionPara(this.usuario, mensaje)
            
            return notificacion
        }
    }
}