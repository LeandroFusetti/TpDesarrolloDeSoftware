/*
export const EstadoReserva = {
    PENDIENTE: "PENDIENTE",
    CONFIRMADA: "CONFIRMADA",
    CANCELADA: "CANCELADA"
};*/

import { 
    NotFoundError, 
    NotAvailable, 
    NotHuespedCapacity,
    ConflictError } 
from '../../errors/AppError.js'

export class EstadoReserva {

    constructor() { }

    static fromString(str) {
        switch (str) {
            case 'PENDIENTE': return new Pendiente();
            case 'CONFIRMADA': return new Confirmada();
            case 'CANCELADA': return new Cancelada();
            default: throw new Error('Estado desconocido');
        }
    }

    static verNombreDeClase() {
        console.log(className(this));
    }

}

export class Pendiente extends EstadoReserva {

    confirmarReserva(reserva) {
        reserva.estado = 'CONFIRMADA'

        // notificar al huesped
        const mensaje = "La reserva fue CONFIRMADA por el anfitrion"
        return reserva.notificacionAlHuesped(mensaje);
    }

    rechazarReserva(reserva) {
        reserva.estado = 'RECHAZADA'

        // notificar al huesped

       const mensaje = "La reserva fue RECHAZADA por el anfitrion"

        return reserva.notificacionAlHuesped(mensaje);
    }

    cancelarReserva(reserva) {
        reserva.estado = 'CANCELADA'

        // notificar al anfitrion
        const mensaje = "La reserva fue CANCELADA por el huesped"
        return reserva.notificacionAlAnfitrion(mensaje);
    }
}

export class Confirmada extends EstadoReserva {
    
    confirmarReserva(reserva) {
        throw new ConflictError ("No se puede CONFIRMAR una reserva que esta CONFIRMADA")
    }

    rechazarReserva(reserva) {
        throw new ConflictError ("No se puede RECHAZAR una reserva que esta CONFIRMADA")
    }

    cancelarReserva(reserva) {
        reserva.estado = 'CANCELADA'
        // notificar al anfitrion
        const mensaje = "La reserva fue CANCELADA por el huesped"
        return reserva.notificacionAlAnfitrion(mensaje);
    }
}

export class Cancelada extends EstadoReserva {
    
    confirmarReserva(reserva) {
        throw new ConflictError ("No se puede CONFIRMAR una reserva que esta CANCELADA")
    }

    rechazarReserva(reserva) {
        throw new ConflictError ("No se puede RECHAZAR una reserva que esta CANCELADA")
    }

    cancelarReserva(reserva) {
        throw new ConflictError ("No se puede CANCELAR una reserva que esta CANCELADA")
    }
}

export class Rechazada extends EstadoReserva {
    
    confirmarReserva(reserva) {
        throw new ConflictError ("No se puede CONFIRMAR una reserva que esta RECHAZADA")
    }

    rechazarReserva(reserva) {
        throw new ConflictError ("No se puede RECHAZAR una reserva que esta RECHAZADA")
    }

    cancelarReserva(reserva) {
        throw new ConflictError ("No se puede CANCELAR una reserva que esta RECHAZADA")
    }
}