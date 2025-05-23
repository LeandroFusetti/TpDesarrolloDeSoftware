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
    
        

        const usuarioGuardado = this.userRepository.save(new Usuario(nombre,email,tipoUsuario))
        return usuarioGuardado
    }
}