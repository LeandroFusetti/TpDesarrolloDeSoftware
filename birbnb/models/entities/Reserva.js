import {EstadoReserva} from "./EstadoReserva.js";

export class Reserva {
    id;
    
    constructor(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        this.fechaAlta = fechaAlta;
        this.huespedReservador = huespedReservador;
        this.cantHuespedes = cantHuespedes;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.estado = EstadoReserva.PENDIENTE;
        this.precioPorNoche = precioPorNoche
    }

    estaPendiente() {
        return this.estado === EstadoReserva.PENDIENTE
    }
    
    estaConfirmada() {
        return this.estado === EstadoReserva.CONFIRMADA;
    }

    tieneFechaEntre(rangoDeFechas) {
       return this.rangoFechas.seSuperponeCon(rangoDeFechas);
    }

    actualizarEstado(estadoDeReserva) {
        this.estado = estadoDeReserva;
    }
    cancelarReserva(){
        this.estado=EstadoReserva.CANCELADA
    }
}