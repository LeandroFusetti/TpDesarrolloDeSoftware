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

    async findByFiltro(filtros){

          const alojamientos = await this.alojamientoRepository.findAll(filtros);
          return alojamientos.map(alojamiento => this.toDTO(alojamiento));


    }
}