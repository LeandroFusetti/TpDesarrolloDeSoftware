import {EstadoReserva} from "./EstadoReserva.js";
import {Notificacion} from "./Notificacion.js";

const mensajesPorEstado = {
    [EstadoReserva.CONFIRMADA]: "Tu reserva fue confirmada.",
    [EstadoReserva.CANCELADA]: "Tu reserva fue cancelada.",
    [EstadoReserva.PENDIENTE]: "Tu reserva está pendiente."
};

export class FactoryNotificacion {
    constructor() {}

    crearSegunReserva(reserva) {
        const reservador = reserva.huespedReservador;
        const mensaje = this.mensajeReserva(reserva);
        return new Notificacion(mensaje, reservador);
    }

    mensajeReserva(reserva) {
        return `${mensajesPorEstado[reserva.estado]} en ${reserva.alojamiento.nombre} 
            ${reserva.rangoFechas.printRangoFechas()}`
    }
}