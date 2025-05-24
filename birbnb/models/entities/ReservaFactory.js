/*
import { EstadoReserva } from "./EstadoReserva.js";
import { NotFoundError, NotAvailable, NotHuespedCapacity } from '../../errors/AppError.js'  */

import { RangoFechas } from "./RangoFechas.js";
import { Reserva } from "./Reserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class ReservaFactory {


    constructor() { }
    
    static crearReserva(huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        // Validaciones

        // TODO: faltaria un fromRangoREST
        const rangoFechasInstanciado = new RangoFechas(rangoFechas.fechaInicio, rangoFechas.fechaFin) // Sacar el date del constructor y ponerlo aca...

        ////// VALIDACIONES DE DOMINIO /////////

        // Validar rango de fechas
        if (!alojamiento.estasDisponibleEn(rangoFechasInstanciado)) {
            throw new NotAvailable("El alojamiento ya está reservado en esas fechas")
        }

        Reserva.validarCantidadHuespedes(cantHuespedes, alojamiento);
        /*
        // Validar capacidad de huespedes
        if ( ! alojamiento.puedenAlojarse(cantHuespedes) ) {
            throw new NotHuespedCapacity("La cantidad de huéspedes excede la capacidad del alojamiento")
        }*/

        ////// CREACION DE LA RESERVA //////

        const nuevaReserva = new Reserva(new Date(), huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche);
        
        // crear notificacion
        const mensaje = "Se ha hecho una reserva en " +  alojamiento.nombre 
        const destinatario = alojamiento.anfitrion
    
        const nuevaNotificacion = FactoryNotificacion.crearNotificacion(destinatario, mensaje)

        return [nuevaReserva, nuevaNotificacion];
    }

}