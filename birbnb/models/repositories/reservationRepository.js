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
            const reservaActualizada = await this.model.findByIdAndUpdate(reserva.id, toReservaDB(reserva))
            return fromReservaDb(reservaActualizada)
        } else {
            const nuevaReserva = new this.model(toReservaDB(reserva))
            const reservaGuardada = await nuevaReserva.save()
            return fromReservaDb(reservaGuardada)
        }
    }   

    async findAll(filtros = {}) {
        const query = {}
        
        if (filtros.huespedReservador) {
                query.huespedReservador = filtros.huespedReservador
                // = {huespedReservador: new ObjectId(filtros.huespedReservador)};
        }
        
        return await this.model.find(query)
            .populate("huespedReservador")
            .populate("alojamiento")
            .then(reservas => reservas.map(reserva => fromReservaDb(reserva)))  
    }

    async findById(id) {
        const reservaEncontrada = await this.model.findById(id)
                                            .populate("huespedReservador")
                                            .populate("alojamiento");
        return fromReservaDb(reservaEncontrada);
    }
}

const fromReservaDb = (reservaDB) => {
    // Solo convierte el campo estado, el resto queda igual
    reservaDB.estado = EstadoReserva.fromString(reservaDB.estado);
    return reservaDB;
}

const toReservaDB = (reserva) => {
    // Solo convierte el campo estado, el resto queda igual 
    reserva.estado = reserva.estado.toString();
    return reserva;
}
