import { ReservationModel } from '../schemas/reservationSchema.js';

export class ReservationRepository {
    constructor(){
        this.model=ReservationModel
    }
    
    // Guardar una nueva reserva
    async save(reserva) {
        const nuevaReserva = new this.model(reserva);
        const reservaGuardada = await nuevaReserva.save();
        return reservaGuardada
    }

    // Actualizar una reserva existente
    async update(reserva) {
        const reservaActualizada = await this.model.findByIdAndUpdate(
            reserva.id,
            reserva,
            { new: true } // para que devuelva el documento actualizado
        );
        return reservaActualizada;
    }
    
    // Crear un nueva reserva
    async create(reserva) {
        const nuevaReserva = new this.model(reserva);
        const reservaGuardada = await nuevaReserva.save();
        return await reservaGuardada.populate("anfitrion");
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

/*
const fromReservaDb = (reservaDB) => {
    return reservaDB;
}

const toReservaDB = (reserva) => {
    return reserva;
}
*/
