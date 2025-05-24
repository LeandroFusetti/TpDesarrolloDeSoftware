import {EstadoReserva, Pendiente} from "./EstadoReserva.js";
import { NotFoundError, NotAvailable, NotHuespedCapacity, ConflictError } from '../../errors/AppError.js'

export class Reserva {
    id;
    
    constructor(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        this.fechaAlta = fechaAlta;
        this.huespedReservador = huespedReservador;
        this.cantHuespedes = cantHuespedes;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.estado = 'PENDIENTE';
        this.precioPorNoche = precioPorNoche
    }

    superEstado() {
        return EstadoReserva.fromString(this.estado)
    }

    ////// CAMBIOS DE ESTADO //////

    confirmarReserva() { 
        this.superEstado().confirmarReserva(this);
    }

    rechazarReserva() {
        this.superEstado().rechazarReserva(this);
    }

    cancelarReserva() {
        this.superEstado().cancelarReserva(this);
    }

    /////// VALIDACIONES ///////

    tieneFechaEntre(rangoDeFechas) {
       return this.rangoFechas.seSuperponeCon(rangoDeFechas);
    }

    static validarCantidadHuespedes(cantHuespedes, alojamiento) {
        if (!alojamiento.puedenAlojarse(cantHuespedes)) {
            throw new ConflictError ("La cantidad de huéspedes excede la capacidad del alojamiento");
        }
    }

    pasoFechaInicial() {
        const fechaActual = new Date();
        const fechaInicial = new Date(this.rangoFechas.fechaInicio);
        return fechaActual > fechaInicial;
    }

    ////// OTROS ///////

    actualizarCantidadHuespedes(cantHuespedes){

        this.validarCantidadHuespedes(cantHuespedes, this.alojamiento);

        this.cantHuespedes = cantHuespedes;
    }
}