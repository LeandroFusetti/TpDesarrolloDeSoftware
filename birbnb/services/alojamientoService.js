import { Alojamiento } from '../models/entities/Alojamiento.js'
import { TipoUsuario } from '../models/entities/TipoUsuario.js'
import { Usuario } from '../models/entities/Usuario.js'
//import { EstadoReserva } from '../models/entities/EstadoReserva.js'
import { NotFoundError } from '../errors/AppError.js'


export class AlojamientoService {
    constructor(alojamientoRepository, userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.alojamientoRepository = alojamientoRepository
        this.userRepository = userRepository

    }

    async findById(id){
    const alojamiento = await this.alojamientoRepository.findById(id);
    if (!alojamiento) {
      throw new NotFoundError(`Alojamiento con id ${id} no encontrado`);
    }
    return this.toDTO(alojamiento);
    }

     toDTO(alojamiento) {
    return {
      id: alojamiento.id,
      anfitrion:alojamiento.anfitrion,
      nombre: alojamiento.nombre,
      descripcion: alojamiento.descripcion,
      precioPorNoche: alojamiento.precioPorNoche,
      moneda: alojamiento.moneda,
      horarioCheckIn:alojamiento.horarioCheckIn,
      horarioCheckout:alojamiento.horarioCheckout,
      direccion:alojamiento.direccion,
      cantHuespedesMax:alojamiento.cantHuespedesMax,
      caracteristicas: alojamiento.caracteristicas

    };
  }

    async create(alojamiento) {
        const { anfitrion, nombre, descripcion ,precioPorNoche,moneda,horarioCheckIn,horarioCheckOut,direccion,cantHuespedesMax, caracteristicas} = alojamiento
        const alojamientoParaGuardar= new Alojamiento(anfitrion, nombre, descripcion ,precioPorNoche,moneda,horarioCheckIn,horarioCheckOut,direccion,cantHuespedesMax, caracteristicas)


        const alojamientoGuardado = this.alojamientoRepository.save(alojamientoParaGuardar)
        return alojamientoGuardado
    }

    async findByFiltro(filtros, page, limit) {
      const skip = (page - 1) * limit;

        const [total, alojamientos] = await Promise.all([
          this.alojamientoRepository.count(filtros),
          this.alojamientoRepository.findAll(filtros, skip, limit)
        ]);

        return {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          data: alojamientos.map(alojamiento => this.toDTO(alojamiento))
        };
      }
}