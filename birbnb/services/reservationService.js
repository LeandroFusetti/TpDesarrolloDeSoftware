import { Reserva } from '../models/entities/Reserva.js'
import { EstadoReserva } from '../models/entities/EstadoReserva.js'

export class ReservationService {
    constructor(alojamientoRepository, userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.alojamientoRepository = alojamientoRepository
        this.userRepository = userRepository
    }

    createReservation(idAlojamiento, idHuespedReservador, cantHuespedes, rangoFechas) {
        const alojamiento = this.alojamientoRepository.findById(idAlojamiento)
        const huesped = this.userRepository.findById(idHuespedReservador)

        if (!alojamiento || !huesped) {
            throw new Error("Alojamiento o huésped no encontrado") // Manejar con middleware
        }

        // Check que el alojamiento no esté reservado en el rango de fechas y que la cantidad de huéspedes no exceda la capacidad del alojamiento.. Middelware???
        if (alojamiento.estaReservado(rangoFechas)) {
            throw new Error("El alojamiento ya está reservado en esas fechas")
        }

        if (cantHuespedes > alojamiento.capacidad) {
            throw new Error("La cantidad de huéspedes excede la capacidad del alojamiento")
        }

        const reserva =  new Reserva(new Date(), huesped, cantHuespedes, alojamiento, rangoFechas, EstadoReserva.PENDIENTE, alojamiento.precioPorNoche)

        const reservawid = this.reservaRepository.save(reserva)
        return reservawid
    }
}
