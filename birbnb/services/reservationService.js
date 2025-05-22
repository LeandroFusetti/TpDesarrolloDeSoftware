import { Reserva } from '../models/entities/Reserva.js'
import { EstadoReserva } from '../models/entities/EstadoReserva.js'
import{Usuario}from '../models/entities/Usuario.js'
import { NotFoundError } from '../errors/AppError.js'
import { RangoFechas } from '../models/entities/RangoFechas.js'

export class ReservationService {
    constructor(alojamientoRepository, userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.alojamientoRepository = alojamientoRepository
        this.userRepository = userRepository

    }

    async create(reserva) {
        const { alojamiento: idAlojamiento, huespedReservador: idHuespedReservador, cantHuespedes, rangoFechas } = reserva

        // Instanciar rangoFechas
        const rangoFechasInstanciado = new RangoFechas(rangoFechas.fechaInicio, rangoFechas.fechaFin)
        console.log(rangoFechasInstanciado)

        const alojamientoDoc = await this.alojamientoRepository.findById(idAlojamiento)
        // const huespedDoc = await

        console.log(alojamientoDoc)
        console.log(alojamientoDoc.reservas)

        //const{__v,reservas,createdAt,updatedAt,anfitrion,...alojamientoReducido}=alojamientoDoc

        if (!alojamientoDoc) {
            throw new NotFoundError(`Alojamiento con id ${idAlojamiento} no encontrado`) 
        } 
/* 
        if (!huesped) {
            throw new NotFoundError(`Huesped con id ${idHuespedReservador} no encontrado`) 
        } */
        
        // Validate rangoFechas
        if (!alojamientoDoc.estasDisponibleEn(rangoFechasInstanciado)) {
            throw new NotFoundError("El alojamiento ya está reservado en esas fechas")
        }

        // Validate capacidad 
        if (cantHuespedes > alojamientoDoc.capacidad) {
            throw new Error("La cantidad de huéspedes excede la capacidad del alojamiento")
        }
       
        const reservaSinId =  new Reserva(new Date(), idHuespedReservador, cantHuespedes, alojamientoDoc, rangoFechasInstanciado, alojamientoDoc.precioPorNoche)
        
        
        //const reservaGuardada =this.userRepository.save(reservaSinId)
        //const usuario=this.userRepository.buscarUsuarioPorId(idHuespedReservador)
      
        
        //usuario.agregarReserva(reservaGuardada)
       // this.userRepository.save(usuario)

       //con el .save hago el insert
        const reservaGuardada = await this.reservaRepository.save(reservaSinId)
        
       
        return this.toDto(reservaGuardada)
    }

    async findAll(filtros={}){
        const reservas= await this.reservaRepository.findAll(filtros)
        
        
        const result=reservas.map(reserva => this.toDto(reserva))
        console.log(result);
        
        return result;
    }

    async cancelarReserva(reservaId){

        const reserva = await this.reservaRepository.findById(reservaId)
        
        if (!reserva) {
         throw new NotFoundError(`Reserva con id ${reservaId} no encontrada`);
        }
        reserva.cancelarReserva()
        const reservaCancelada= await this.reservaRepository.save(reserva)
        console.log(reservaCancelada);
        return this.toDto(reservaCancelada);
        }
    
    
    toDto(reserva) {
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
}


}