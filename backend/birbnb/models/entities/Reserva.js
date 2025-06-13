import {EstadoReserva, Pendiente} from "./EstadoReserva.js";
import { NotFoundError, NotAvailable, NotHuespedCapacity, ConflictError } from '../../errors/AppError.js'
import { FactoryNotificacion } from "./FactoryNotificacion.js";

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
        return this.superEstado().confirmarReserva(this);
    }

    rechazarReserva() {
        return this.superEstado().rechazarReserva(this);
    }

    cancelarReserva() {
        return this.superEstado().cancelarReserva(this);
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

        Reserva.validarCantidadHuespedes(cantHuespedes, this.alojamiento);

        this.cantHuespedes = cantHuespedes;
    }

    notificacionAlHuesped(mensaje) {
        const destinatario = this.huespedReservador
        const nuevaNotificacion = FactoryNotificacion.crearNotificacion(destinatario, mensaje)
        return nuevaNotificacion;
    }

    notificacionAlAnfitrion(mensaje) {
        const destinatario = this.alojamiento.anfitrion
        const nuevaNotificacion = FactoryNotificacion.crearNotificacion(destinatario, mensaje)
        return nuevaNotificacion;
    }

    estaPendiente() {
        return this.superEstado() instanceof Pendiente;
    }

}