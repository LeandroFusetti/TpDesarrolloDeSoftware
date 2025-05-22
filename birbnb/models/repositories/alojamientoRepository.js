
import { AlojamientoModel } from '../schemas/alojamientoSchema.js';
import { Types } from 'mongoose';
const { ObjectId } = Types;

export class AlojamientoRepository {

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

        }

    async findById(id) {
            return await this.model.findById(id)//.populate("anfitrion")

        }

    async findAll(filtros){
        const query ={}

        if (filtros.pais) {
        query["direccion.pais"] = filtros.pais;
        }
        if (filtros.ciudad) {
        query["direccion.ciudad"] = filtros.ciudad;
        }

        if (filtros.precioMin) {
            query.precioPorNoche = { $gt: Number(filtros.precioMin) };
        }
        if (filtros.precioMax) {
            query.precioPorNoche = { $lt: Number(filtros.precioMax) };
        }
        if (filtros.huespedesMin) {
            query.cantHuespedesMax = { $gt: Number(filtros.huespedesMin) };
        }
        if (filtros.caractEspecial && filtros.caractEspecial.length > 0) {
        query.caracteristicas = { $all: filtros.caractEspecial };
        }
        return await this.model.find(query)/*.populate('Reserva')*/;
    
    }

}