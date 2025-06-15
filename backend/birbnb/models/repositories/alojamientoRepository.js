
import { AlojamientoModel } from '../schemas/alojamientoSchema.js';
import { ReservationModel } from '../schemas/reservationSchema.js';
import { Types } from 'mongoose';
const { ObjectId } = Types;
import { RangoFechas } from '../entities/RangoFechas.js';
import { Reserva } from '../entities/Reserva.js';




export class AlojamientoRepository {

    constructor() {
        this.model = AlojamientoModel
    }

    async save(alojamiento) {
        if (alojamiento.id) {
            const alojamientoActualizada = await this.model.findByIdAndUpdate(alojamiento.id,alojamiento, { new: true })
            return alojamientoActualizada
        }else{
            const nuevoAlojamiento= new this.model(alojamiento)
            const AlojameintoGuardado= nuevoAlojamiento.save()
            return AlojameintoGuardado
        }
}

    async findById(id) {
        const alojamiento = await this.model.findById(id).populate("anfitrion")
        
        if ( alojamiento ) {
            const reservasTraidas = await ReservationModel.find({ alojamiento: alojamiento._id })
            alojamiento.reservas = reservasTraidas           
        }
        return alojamiento
    }
  
  
    async findAll(filtros = {}, skip = 0, limit = 10) {
        const query = this.buildQuery(filtros);

        return await AlojamientoModel
            .find(query)
            .skip(skip)
            .limit(limit)
            .populate("anfitrion")
    }

    buildQuery(filtros = {}) {
        const query = {};

        if (filtros.pais) {
            query["direccion.pais"] = filtros.pais;
        }
        if (filtros.ciudad) {
            query["direccion.ciudad"] = filtros.ciudad;
        }
        if (filtros.precioMin) {
            query.precioPorNoche = { ...query.precioPorNoche, $gt: Number(filtros.precioMin) };
        }
        if (filtros.precioMax) {
            query.precioPorNoche = { ...query.precioPorNoche, $lt: Number(filtros.precioMax) };
        }
        if (filtros.huespedesMin) {
            query.cantHuespedesMax = { $gt: Number(filtros.huespedesMin) };
        }
        if (filtros.caractEspecial && filtros.caractEspecial.length > 0) {
            query.caracteristicas = { $all: filtros.caractEspecial };
        }
        return query;
    }

    async countByFiltro(filtros = {}) {
        const query = this.buildQuery(filtros);
        return await this.model.countDocuments(query);
    }
}