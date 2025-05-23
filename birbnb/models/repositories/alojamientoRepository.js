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
import { ReservationModel } from '../schemas/reservationSchema.js';
import { Types } from 'mongoose';
import { RangoFechas } from '../entities/RangoFechas.js';
import { Reserva } from '../entities/Reserva.js';

// const { ObjectId } = Types;

export class AlojamientoRepository {

    constructor() {
        this.model = AlojamientoModel
    }

    async save(alojamiento) {
        //hacerlo d la otra forma
        if (alojamiento.id) {
            const alojamientoActualizada = await this.model.findByIdAndUpdate(alojamiento.id,alojamiento)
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
        const alojamiento = await this.model.findById(id).populate("anfitrion")
        
        if ( alojamiento ) {
            const reservasTraidas = await ReservationModel.find({ alojamiento: alojamiento._id })

            /*
            const reservasConRango = reservasTraidas.map(r => {
                const rangoFechasI = new RangoFechas(
                    new Date(r.rangoFechas.fechaInicio),
                    new Date(r.rangoFechas.fechaFin)
                );

                const reservaInstanciada = new Reserva(
                    r.fechaAlta,
                    r.huespedReservador,
                    r.cantHuespedes,
                    r.alojamiento,
                    rangoFechasI,
                    r.precioPorNoche
                );

                reservaInstanciada.id = r._id;
                reservaInstanciada.estado = r.estado;
                return reservaInstanciada;
                
            })
            */

            alojamiento.reservas = reservasTraidas
            
        }

        return alojamiento
    }
/*
async save(reservation) {
        const newReservation = new this.model(reservation);
        const reservaGuardada = await newReservation.save();
        return reservaGuardada;
    }*/
}