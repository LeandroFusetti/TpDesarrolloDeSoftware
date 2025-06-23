
import { AlojamientoModel } from '../schemas/alojamientoSchema.js';
import { ReservationModel } from '../schemas/reservationSchema.js';

export class AlojamientoRepository {

    constructor() {
        this.model = AlojamientoModel
    }

    // Crear un nuevo alojamiento
    async save(alojamiento) {
        const nuevoAlojamiento = new this.model(alojamiento);
        const alojamientoGuardado = await nuevoAlojamiento.save();
        return await alojamientoGuardado.populate("anfitrion");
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
        const query = buildQuery(filtros);

        let alojamientos = await AlojamientoModel
            .find(query)
            .skip(skip)
            .limit(limit)
            .populate("anfitrion")

        if (filtros.fechaInicio && filtros.fechaFin) {
            alojamientos = await filtrarAlojamientosDisponibles(alojamientos, filtros.fechaInicio, filtros.fechaFin);
        }

        return alojamientos;
    }

    async countByFiltro(filtros = {}) {
        console.log("countByFiltro", filtros);
        
        const query = buildQuery(filtros);
        let alojamientos = await this.model.find(query);

        if (filtros.fechaInicio && filtros.fechaFin) {
            alojamientos = await filtrarAlojamientosDisponibles(alojamientos, filtros.fechaInicio, filtros.fechaFin);
            return alojamientos.length;
        }

        return await this.model.countDocuments(query);
    }
}

function buildQuery(filtros = {}) {
    const query = {};

    if (filtros.pais) {
        query["direccion.pais"] = filtros.pais;
    }
    if (filtros.ciudad) {
        query["direccion.ciudad"] = filtros.ciudad;
    }
    if (filtros.precioMin) {
        query.precioPorNoche = { ...query.precioPorNoche, $gte: Number(filtros.precioMin) };
    }
    if (filtros.precioMax) {
        query.precioPorNoche = { ...query.precioPorNoche, $lte: Number(filtros.precioMax) };
    }
    if (filtros.huespedesMin) {
        query.cantHuespedesMax = { $gte: Number(filtros.huespedesMin) };
    }
    if (filtros.caractEspecial && filtros.caractEspecial.length > 0) {
        query.caracteristicas = { $all: filtros.caractEspecial };
    }
    return query;
}

async function filtrarAlojamientosDisponibles(alojamientos, fechaInicioStr, fechaFinStr) {
    const fechaInicio = new Date(fechaInicioStr);
    const fechaFin = new Date(fechaFinStr);

    const alojamientosDisponibles = [];
    for (const alojamiento of alojamientos) {
        const reservasSuperpuestas = await ReservationModel.find({
            alojamiento: alojamiento._id,
            "rangoFechas.fechaInicio": { $lt: fechaFin },
            "rangoFechas.fechaFin": { $gt: fechaInicio },
            estado: { $nin: ["CANCELADA", "RECHAZADA"] }
        });
        if (reservasSuperpuestas.length === 0) {
            alojamientosDisponibles.push(alojamiento);
        }
    }
    return alojamientosDisponibles;
}