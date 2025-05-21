import { TipoUsuario } from '../models/entities/TipoUsuario.js'
import { Usuario } from '../models/entities/Usuario.js'
//import { EstadoReserva } from '../models/entities/EstadoReserva.js'
//import { NotFoundError, ValidateError, ConflictError } from '../models/errors/AppError.js'


export class UsuarioService {
    constructor( userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.userRepository = userRepository
    }

    async findById(id){
    const usuario = await this.userRepository.findById(id);
    if (!usuario) {
      throw new NotFoundError(`Usuario con id ${id} no encontrado`);
    }
    return this.toDTO(usuario);
    }

     toDTO(usuario) {
    return {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.precioBase,
      tipoUsuario: usuario.tipoUsuario,
      reservas: usuario.reservas
    };
  }

    async create(usuario) {
        const { nombre, email, tipo } = usuario
        
        
       
        if(tipo =="HUSPED"){
           var tipoUsuario = TipoUsuario.HUESPED
        }
        if(tipo =="ANFITRION"){
           var tipoUsuario = TipoUsuario.ANFITRION
        }
        
        /* 
        const alojamiento = await this.alojamientoRepository.findById(idAlojamiento)
        const huesped = await this.userRepository.findById(idHuespedReservador)
        */

     

/*
        if (!alojamiento) {
            throw new NotFoundError(`Alojamiento con id ${idAlojamiento} no encontrado`) 
        } 

        if (!huesped) {
            throw new NotFoundError(`Huesped con id ${idHuespedReservador} no encontrado`) 
        }
        
        // Validate rangoFechas
        if (alojamiento.estaReservado(rangoFechas)) {
            throw new Error("El alojamiento ya está reservado en esas fechas")
        }

        // Validate capacidad 
        if (cantHuespedes > alojamiento.capacidad) {
            throw new Error("La cantidad de huéspedes excede la capacidad del alojamiento")
        }
*/
        

        const usuarioGuardado = this.userRepository.save(new Usuario(nombre,email,tipoUsuario))
        return usuarioGuardado
    }
}