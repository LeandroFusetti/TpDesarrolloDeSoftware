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

    async save(reserva){
        //hacerlo d la otra forma
        if(reserva.id){
            const reservaActualizada =await this.model.findByIdAndUpdate(reserva.id,reserva)
            return reservaActualizada
        }else{
            const nuevaReserva= new this.model(reserva)
            const reservaGuardada= nuevaReserva.save()
            return reservaGuardada
        }
/*
       const query = reservation.id ? { _id: reservation.id } : { _id: new this.model()._id };
        return await this.model.findOneAndUpdate(
            query,
            reservation,
            { 
                new: true, 
                runValidators: true,
                upsert: true
            }
        )*/
}

async findAll(filtro){
        return await this.model.find({huespedReservador: new ObjectId(filtro)} );

}
 async findById(id) {
        return await this.model.findById(id);
    }
/*
async save(reservation) {
        const newReservation = new this.model(reservation);
        const reservaGuardada = await newReservation.save();
        return reservaGuardada;
    }*/
}