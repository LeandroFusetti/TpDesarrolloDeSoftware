import { Reserva } from '../entities/Reserva.js';
import { EstadoReserva } from '../entities/EstadoReserva.js';
import { ReservationModel } from '../schemas/reservationSchema.js';
import { Types } from 'mongoose';
const { ObjectId } = Types;

export class ReservationRepository {
    constructor(){
        this.model=ReservationModel
    }

    async save(reserva) {

        if (reserva.id) {
            const reservaActualizada = await this.model.findByIdAndUpdate(reserva.id, reserva)
            return reservaActualizada
        } else {
            const nuevaReserva = new this.model(reserva)
            const reservaGuardada = await nuevaReserva.save()
            return reservaGuardada
        }
    }    


    async findAll(filtros = {}) {
        const query = {}

        if (filtros.huespedReservador) {
                query.huespedReservador = filtros.huespedReservador
        }
        
        return await this.model.find(query)
            .populate("huespedReservador")
            .populate("alojamiento")
    }

    async findById(id) {
        const reservaEncontrada = await this.model.findById(id)
                                            .populate("huespedReservador")
                                            .populate("alojamiento");
        return reservaEncontrada;
    }
}

const fromReservaDb = (reservaDB) => {
    return reservaDB;
}

const toReservaDB = (reserva) => {
    return reserva;
}
