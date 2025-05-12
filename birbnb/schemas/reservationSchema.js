// reservationSchema.js
import { z } from 'zod'

export const reservationSchema = z.object({
    alojamiento: z.number().int().positive(), // ID entero positivo
    huespedReservador: z.number().int().positive(), // ID entero positivo
    cantHuespedes: z.number().int().positive(),
    rangoFechas: z.object({
        fechaInicio: z.string().refine(str => !isNaN(Date.parse(str)), {
            message: 'fechaInicio no es una fecha válida'
        }),
        fechaFin: z.string().refine(str => !isNaN(Date.parse(str)), {
            message: 'fechaFin no es una fecha válida'
        })
    }).refine(({ fechaInicio, fechaFin }) => {
        return new Date(fechaInicio) < new Date(fechaFin)
    }, {
        message: 'fechaInicio debe ser anterior a fechaFin',
        path: ['fechaInicio']
    })
})
