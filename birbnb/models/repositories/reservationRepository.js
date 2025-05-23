import { Reserva } from '../entities/Reserva.js';
import { ReservationModel } from '../schemas/reservationSchema.js';
import { Types } from 'mongoose';
const { ObjectId } = Types;

export class ReservationRepository {
    //reservations = [];
/*
    save(reservation) {
        reservation.id = this.reservations.length + 1; 
        this.reservations.push(reservation);
        return reservation;
    }
    */
    constructor(){
        this.model=ReservationModel
    }

    async save(reserva) {

        if (reserva.id) {
            const reservaActualizada = await this.model.findByIdAndUpdate(reserva.id,reserva)
            return reservaActualizada
        } else {
            const nuevaReserva = new this.model(reserva)
            const reservaGuardada = await nuevaReserva.save()
            return reservaGuardada
        }
    }   

    async findAll(filtros = {}) {
        const query = {}
        console.log(filtros);
        
        if (filtros.huespedReservador) {
                query.huespedReservador = filtros.huespedReservador

                // = {huespedReservador: new ObjectId(filtros.huespedReservador)};
        
        }
        
        
        return await this.model.find(query )
            .populate("huespedReservador")
            .populate("alojamiento")
            
        /* 
        if (filtros.alojamiento) {
                query.alojamiento = { alojamiento: new ObjectId(filtros.alojamiento)};
                return await this.model.find(query.alojamiento);
            }else return await this.model.find(query);
        */ 
    }

    async findById(id) {
        return await this.model.findById(id)
        .populate("huespedReservador")
        .populate("alojamiento");
    }

/*
async save(reservation) {
        const newReservation = new this.model(reservation);
        const reservaGuardada = await newReservation.save();
        return reservaGuardada;
    }*/
}