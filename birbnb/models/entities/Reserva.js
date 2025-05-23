import {EstadoReserva, Pendiente} from "./EstadoReserva.js";

export class Reserva {
    id;
    
    constructor(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        this.fechaAlta = fechaAlta;
        this.huespedReservador = huespedReservador;
        this.cantHuespedes = cantHuespedes;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.estado = new Pendiente();
        this.precioPorNoche = precioPorNoche
    }

    estaCancelada() {
        return this.estado === EstadoReserva.CANCELADA;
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
    actualizarCantidadHuespedes(cantHuespedes){
        this.cantHuespedes=cantHuespedes;
    }
    cancelarReserva() {
        this.estado = EstadoReserva.CANCELADA
    }

    pasoFechaInicial() {
        const fechaActual = new Date();
        const fechaInicial = new Date(this.rangoFechas.fechaInicio);
        return fechaActual > fechaInicial;
    }

}