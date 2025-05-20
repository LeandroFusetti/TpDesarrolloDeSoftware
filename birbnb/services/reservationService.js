import { Reserva } from '../models/entities/Reserva.js'
import { EstadoReserva } from '../models/entities/EstadoReserva.js'
import{Usuario}from '../models/entities/Usuario.js'
//import { NotFoundError, ValidateError, ConflictError } from '../models/errors/AppError.js'

export class ReservationService {
    constructor(alojamientoRepository, userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.alojamientoRepository = alojamientoRepository
        this.userRepository = userRepository

    }

    async create(reserva) {
        const { alojamiento: idAlojamiento, huespedReservador: idHuespedReservador, cantHuespedes, rangoFechas } = reserva

        /* 
        const alojamiento = await this.alojamientoRepository.findById(idAlojamiento)
        const huesped = await this.userRepository.findById(idHuespedReservador)
        */

        const alojamiento = "alojamiento1"
        
        

/*
        if (!alojamiento) {
            throw new NotFoundError(`Alojamiento con id ${idAlojamiento} no encontrado`) 
        } 

        if (!huesped) {
            throw new NotFoundError(`Huesped con id ${idHuespedReservador} no encontrado`) 
        }
        
        // Validate rangoFechas
        if (alojamiento.estaReservado(rangoFechas)) {
            throw new Error("El alojamiento ya está reservado en esas fechas")
        }

        // Validate capacidad 
        if (cantHuespedes > alojamiento.capacidad) {
            throw new Error("La cantidad de huéspedes excede la capacidad del alojamiento")
        }
*/
        const reservaGuardada =  new Reserva(new Date(), idHuespedReservador, cantHuespedes, alojamiento, rangoFechas,215, EstadoReserva.PENDIENTE )
        this.userRepository.save(reservaGuardada)
        const usuario=this.userRepository.buscarUsuarioPorId(idHuespedReservador)
        console.log(usuario);
        
        usuario.agregarReserva(reservaGuardada)
        this.userRepository.save(usuario)
        const reservawid = this.reservaRepository.save(reservaGuardada)
        return reservawid
    }
}

/*
const toDto = (reserva) => {
    return {
        id: reserva.id,
        huespedReservador: reserva.huespedReservador,
        cantHuespedes: reserva.cantHuespedes,
        alojamiento: reserva.alojamiento,
        rangoFechas: {
            fechaInicio: reserva.rangoFechas.fechaInicio,
            fechaFin: reserva.rangoFechas.fechaFin
        },
        precioPorNoche: reserva.precioPorNoche,
        estado: reserva.estado,
        fechaAlta: reserva.fechaAlta
    }
}*/