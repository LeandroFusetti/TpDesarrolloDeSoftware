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




    async createReservation(req, res,next) {

        try {

            const reserva = await this.ReservationService.create(req.body)
            res.status(201).json({
                message: "Reserva creada",
                reserva: reserva
            })
        } catch (error) {
            next(error)
        }
/*
        // {
        //     "huespedReservador": 1,
        //     "cantHuespedes": 2,
        //     "rangoFechas": { -> Entiendo que el front me lo puede enviar de esta forma
        //         "fechaInicio": "2023-10-01",
        //         "fechaFin": "2023-10-05"
        //     },
        //     "alojamiento": 1
        // }

        
        const resultBody = reservationSchema.safeParse(req.body)
        console.log(resultBody);
        
        if (!result.success) {
            return res.status(400).json({ error: result.error.issues });
        }

        const { 
            alojamiento: idAlojamiento, 
            huespedReservador: idHuespedReservador, 
            cantHuespedes, 
            rangoFechas: { fechaInicio, fechaFin } 
        } = resultBody

        const rangoFechas = crearRangoFechasDesdeStrings(fechaInicio, fechaFin)

        const reservac = this.ReservationService.createReservation(idAlojamiento, idHuespedReservador, cantHuespedes, rangoFechas)

        res.status(201).json({
            message: "Reserva creada",
            reserva: aReservaRest(reservac)
        })
            */
    }


}