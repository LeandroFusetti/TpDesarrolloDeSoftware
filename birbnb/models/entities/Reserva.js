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

    // cambios de estado

    confirmarReserva() { 
        this.estado = EstadoReserva.CONFIRMADA;
    }

    cancelarReserva() {
        this.estado = EstadoReserva.CANCELADA
    }

    /*
    actualizarEstado(estadoDeReserva) {
        this.estado = estadoDeReserva;
    } */

    // chequeos de estado
    
    estaCancelada() {
        return this.estado === EstadoReserva.CANCELADA;
    }
    
    estaPendiente() {
        return this.estado === EstadoReserva.PENDIENTE
    }
    
    estaConfirmada() {
        return this.estado === EstadoReserva.CONFIRMADA;
    }

    // validaciones

    tieneFechaEntre(rangoDeFechas) {
       return this.rangoFechas.seSuperponeCon(rangoDeFechas);
    }

    // otros

    actualizarCantidadHuespedes(cantHuespedes){
        this.cantHuespedes=cantHuespedes;
    }
    
    pasoFechaInicial() {
        const fechaActual = new Date();
        const fechaInicial = new Date(this.rangoFechas.fechaInicio);
        return fechaActual > fechaInicial;
    }

}