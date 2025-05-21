import { reservationSchema } from '../models/schemas/reservationSchema.js'
import { crearRangoFechasDesdeStrings } from '../utils/rangoFechasUtils.js';


const aReservaRest = (reserva) => {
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

export class ReservationController {

    constructor(ReservationService) {
        this.ReservationService = ReservationService
    }

    async create(req, res,next) {

        try {

            const reserva = await this.ReservationService.create(req.body)
            
            
            res.status(201).json({
                message: "Reserva creada",
                reserva: reserva
            })
            //implementar la clase de manejo d errores genericos
        } catch (error) {
            next(error)
        }

    }

    async findAll(req,res,next){
        try {
            const filtro= req.query.huespedReservador
            
            
            const reservas= await this.ReservationService.findAll(filtro)
            console.log(reservas);
            
            res.status(200).json({
                reservas
            })
        } catch (error) {
            next(error)
        }
    }
    async cancelarReserva(req,res,next){
        try {
            const { id } = req.params;
            const reserva= await this.ReservationService.cancelarReserva(id)
            res.status(201).json({
                reserva
            })
        } catch (error) {
            next(error)
        }
    }
}