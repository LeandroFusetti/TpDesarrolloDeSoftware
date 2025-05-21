/*export class AlojamientoRepository {
    alojamientos = [];

    save(alojamiento) {
        alojamiento.id = this.alojamientos.length + 1; 
        this.alojamientos.push(alojamiento);
        return alojamiento;
    }   

    findById(id) {
        return this.alojamientos.find(alojamiento => alojamiento.id === id);
    }
}*/
import { AlojamientoModel } from '../schemas/alojamientoSchema.js';
import { Types } from 'mongoose';
const { ObjectId } = Types;

export class AlojamientoRepository {
    //reservations = [];
/*
    save(reservation) {
        reservation.id = this.reservations.length + 1; 
        this.reservations.push(reservation);
        return reservation;
    }
    */
    constructor(){
        this.model=AlojamientoModel
    }

    async save(alojamiento){
        //hacerlo d la otra forma
        if(alojamiento.id){
            const alojamientoActualizada =await this.model.findByIdAndUpdate(alojamiento.id,alojamiento)
            return alojamientoActualizada
        }else{
            const nuevoAlojamiento= new this.model(alojamiento)
            const AlojameintoGuardado= nuevoAlojamiento.save()
            return AlojameintoGuardado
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
/*
async findAll(filtro){
        return await this.model.find({huespedReservador: new ObjectId(filtro)} );

}
*/
 async findById(id) {
        return await this.model.findById(id).populate("anfitrion")
    }
/*
async save(reservation) {
        const newReservation = new this.model(reservation);
        const reservaGuardada = await newReservation.save();
        return reservaGuardada;
    }*/
}