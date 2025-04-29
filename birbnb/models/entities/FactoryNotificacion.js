import {EstadoReserva} from "./EstadoReserva.js";
import {Notificacion} from "./Notificacion.js";

const mensajesPorEstado = {
    [EstadoReserva.CONFIRMADA]: "La reserva fue confirmada",
    [EstadoReserva.CANCELADA]: "La reserva ha sido cancelada",
    [EstadoReserva.PENDIENTE]: "Reserva pendiente ha confirmar"
};

export class FactoryNotificacion {
    constructor() {}

    crearSegunReserva(reserva) {
        const reservador = reserva.huespedReservador;
        const mensaje = this.mensajeReserva(reserva);
        return new Notificacion(mensaje, reservador);
    }

    mensajeReserva(reserva) {
        return `${mensajesPorEstado[reserva.estado]} en ${reserva.alojamiento.nombre} ${reserva.rangoFechas.printRangoFechas()}`
    }
}