import { reservationSchema } from '../schemas/reservationSchema.js'

export class ReservationController {

    constructor(ReservationService) {
        this.ReservationService = ReservationService
    }

    createReservation(req, res) {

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

        if (!result.success) {
            return res.status(400).json({ error: result.error.issues });
        }

        const { 
            alojamiento: idAlojamiento, 
            huespedReservador: idHuespedReservador, 
            cantHuespedes, 
            rangoFechas: { fechaInicio, fechaFin } 
        } = resultBody.data

        // Transformas fechas a localDate
        const fechaInicioLocalDate = new Date(fechaInicio)
        const fechaFinLocalDate = new Date(fechaFin)

        this.ReservationService.createReservation(idAlojamiento, idHuespedReservador, cantHuespedes, fechaFinLocalDate, fechaInicioLocalDate)
    }

}