import { Reserva } from '../models/entities/Reserva.js'
import { NotFoundError, NotAvailable, NotHuespedCapacity, ConflictError } from '../errors/AppError.js'
import { RangoFechas } from '../models/entities/RangoFechas.js'
import { CambioEstadoReserva } from '../models/entities/CambioEstadoReserva.js'

export class ReservationService {
    constructor(alojamientoRepository, userRepository, reservaRepository, notificacionRepository) {
        this.reservaRepository = reservaRepository
        this.alojamientoRepository = alojamientoRepository
        this.userRepository = userRepository
        this.notificacionRepository = notificacionRepository
    }

    async create(reserva) {
        const { alojamiento: idAlojamiento, huespedReservador: idHuespedReservador, cantHuespedes, rangoFechas } = reserva

        // Instanciar rangoFechas
        const rangoFechasInstanciado = new RangoFechas(rangoFechas.fechaInicio, rangoFechas.fechaFin) // Sacar el date del constructor y ponerlo aca...

        const alojamientoDoc = await this.alojamientoRepository.findById(idAlojamiento)
        const huespedDoc = await this.userRepository.findById(idHuespedReservador)


        if (!alojamientoDoc) {
            throw new NotFoundError(`Alojamiento con id ${idAlojamiento} no encontrado`) 
        } 
 
        if (!huespedDoc) {
            throw new NotFoundError(`Huesped con id ${idHuespedReservador} no encontrado`) 
        } 
        
        // Validate rangoFechas
        if (!alojamientoDoc.estasDisponibleEn(rangoFechasInstanciado)) {
            throw new NotAvailable("El alojamiento ya está reservado en esas fechas")
        }

        // Validate capacidad 
        if (cantHuespedes > alojamientoDoc.capacidad) {
            throw new NotHuespedCapacity("La cantidad de huéspedes excede la capacidad del alojamiento")
        }
       
        const reservaSinId = new Reserva(new Date(), huespedDoc, cantHuespedes, alojamientoDoc, rangoFechasInstanciado, alojamientoDoc.precioPorNoche)

        const reservaGuardada = await this.reservaRepository.save(reservaSinId)

        // Crear notificacion  - CAMBIAR SEGUN REFACTOR
        //const notificacion = FactoryNotificacion.crearSegunReserva(reservaGuardada)
        //console.log(notificacion)
        // const notificacionGuardada = await this.notificacionRepository.save(notificacion)

        return this.toDto(reservaGuardada)
    }

    async findAll(filtros={}) {
        
        const reservas = await this.reservaRepository.findAll(filtros)
        
        const result = reservas.map(reserva => this.toDto(reserva))
        
        return result;
    }

    async update(reservaId, updatedData) {
        const reserva = await this.reservaRepository.findById(reservaId)
        
        if (!reserva) {
            throw new NotFoundError(`Reserva con id ${reservaId} no encontrada`);
        }
        
        
        const alojamientoDoc = await this.alojamientoRepository.findById(reserva.alojamiento)

        // Para enviar/recibir mensajes
        const anfitrion = alojamientoDoc.anfitrion
        const huesped = reserva.huespedReservador

        const nuevoEstado = updatedData.estado?.toUpperCase();

        if (nuevoEstado) { 
            
            
           // Aclaracion ->  Esto solo lo podria hacer el anfitrion, pero por ahora no tenemos auth. 
            if (nuevoEstado === "CONFIRMADA" || nuevoEstado==="CANCELADA") {
                
                
                const cambioEstadoReserva = new CambioEstadoReserva( nuevoEstado,reserva, huesped)
                

                const notificacionCreada = cambioEstadoReserva.cambiarEstadoReserva()
                
                
                await this.notificacionRepository.save(notificacionCreada)
            }

            // Seguir por aca... MANDAR A CAMBIOESTADO
            /*
            if (nuevoEstado !== "CANCELADA") {
                throw new ConflictError ("No se puede modificar el estado de la reserva a algo distinto de cancelada")
            } */

            if (reserva.estaCancelada()) {
                throw new ConflictError ("No se puede cancelar una reserva ya que esta cancelada")
            } 
            
            if (reserva.pasoFechaInicial()) {
                throw new ConflictError ("No se puede cancelar una reserva que ya ha pasado la fecha de inicio")
            }
        }

        if(updatedData.cantHuespedes){
            if(!alojamientoDoc.puedenAlojarse(updatedData.cantHuespedes)){
                throw new ConflictError ("La cantidad de huspedes supera la cantidad maxima del alojamiento maxima")
            }
            reserva.actualizarCantidadHuespedes(updatedData.cantHuespedes)
        }

        if(updatedData.rangoFechas){
            const rangoFechasInstanciado = new RangoFechas(updatedData.rangoFechas.fechaInicio, updatedData.rangoFechas.fechaFin) 

            if (!alojamientoDoc.estasDisponibleEn(rangoFechasInstanciado)) {
            throw new NotAvailable("El alojamiento ya está reservado en esas fechas")
            }
            reserva.rangoFechas=updatedData.rangoFechas
        }
        
        await this.reservaRepository.save(reserva)
        const reservaActualizada = await this.reservaRepository.findById(reservaId)
   
        return this.toDto(reservaActualizada);
    }

    // Cambiar dto, se puede añadir dto de alojamiento directo aca... 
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

    /*** DISCLAIMER ****
     * 
    - Aca tenemos 2 opciones principales:
    -1) Trabajar con metodos auxiliares privados y manejar todo desde el PATCH (Momentaneamnete son 3 atributos posibles de actualizacion) ("""ELEGIDA""")
    -2) Trabajar con un PUT y actualizar todos los metodos (con sus respectativas logicas y validaciones), seria mas parecido a lo que ya tenemos pero con un cambio en la ruta.
    -3) Existe la posibilidad de trabajar con rutas con verbos, al estilo /reservas/:id/cancelar, donde cada ruta representa un cambio de estado/modificacion interna. Si bien es mas claro, podria llegar a crecer y que tengaamos muchos endpoints para un mismo recurso. 

    ***            ***/

    // Metodos auxiliares 
    

}