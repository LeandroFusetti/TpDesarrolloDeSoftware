import {EstadoReserva} from "./EstadoReserva.js";

export class Reserva {
    constructor(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        this.fechaAlta = fechaAlta;
        this.huespedReservador = huespedReservador;
        this.cantHuespedes = cantHuespedes;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.estado = EstadoReserva.PENDIENTE; // Tengo mis dudas sobre como arranca el estado de la reserva
        this.precioPorNoche = precioPorNoche
    }

    estaConfirmada() {
        return this.estado === EstadoReserva.CONFIRMADA;
    }

    tieneFechaEntre(rangoDeFechas) {
       return this.rangoFechas.seSuperponeCon(rangoDeFechas);
    }

    actualizarEstado() {
        // TODO -> Implementar logica de este method, aca creo que lo de la notifiacion.
    }
}