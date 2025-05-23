import { reservationSchema } from '../models/schemas/reservationSchema.js'
import { crearRangoFechasDesdeStrings } from '../utils/rangoFechasUtils.js';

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
        } catch (error) {
            next(error)
        }

    }

    async findAll(req,res,next) {
        try {
           
            
            const filtros = {
               huespedReservador: req.query.huespedReservador,
              // alojamiento: req.query.alojamiento
            } 
        
            
            const reservas = await this.ReservationService.findAll(filtros)
            
            res.status(200).json({
                reservas
            })
        } catch (error) {
            next(error)
        }
    }
    
    async update(req,res,next){
        try {
            const { id } = req.params;
            const updateDate = req.body;
            const reserva = await this.ReservationService.update(id, updateDate)

            res.status(201).json({
                message: "Reserva Actualizada!",
                reserva
            })
        } catch (error) {
            next(error)
        }
    }
}