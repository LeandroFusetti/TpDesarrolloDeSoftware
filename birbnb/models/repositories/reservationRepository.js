import { Reserva } from '../entities/Reserva.js';
import { ReservationModel } from '../schemas/reservationSchema.js';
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

    async save(reservation){
       const query = reservation.id ? { _id: reservation.id } : { _id: new this.model()._id };
        return await this.model.findOneAndUpdate(
            query,
            reservation,
            { 
                new: true, 
                runValidators: true,
                upsert: true
            }
        )
}/*
async save(reservation) {
        const newReservation = new this.model(reservation);
        const reservaGuardada = await newReservation.save();
        return reservaGuardada;
    }*/
}