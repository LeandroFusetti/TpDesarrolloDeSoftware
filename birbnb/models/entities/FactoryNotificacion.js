import {EstadoReserva} from "./EstadoReserva.js";
import {Notificacion} from "./Notificacion.js";

const mensajesPorEstado = {
    [EstadoReserva.CONFIRMADA]: "La reserva fue confirmada",
    [EstadoReserva.CANCELADA]: "La reserva ha sido cancelada",
    [EstadoReserva.PENDIENTE]: "Reserva pendiente ha confirmar"
};

// Esto deberia ser estatico (java), para poder llamarlo desde cualquier lado sin instanciarlo. 
export class FactoryNotificacion {
    constructor() {}

    static crearNotificacionPara(destinatario, mensaje) {
        // const reservador = reserva.huespedReservador;
        // const mensaje = this.mensajeReserva(reserva);
        return new Notificacion(mensaje, destinatario);
    }

    
    // Por ahora en desuso, ya que el msg se genera en la clase de cambioEstadoReserva
    static mensajeReserva(reserva) {
        return `${mensajesPorEstado[reserva.estado]} en ${reserva.alojamiento.nombre} ${reserva.rangoFechas.printRangoFechas()}`
    }
}