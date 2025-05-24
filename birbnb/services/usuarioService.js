import { ConflictError, NotFoundError } from '../errors/AppError.js';
import { TipoUsuario } from '../models/entities/TipoUsuario.js'
import { Usuario } from '../models/entities/Usuario.js'
// import { EstadoReserva } from '../models/entities/EstadoReserva.js'
// import { NotFoundError, ValidateError, ConflictError } from '../models/errors/AppError.js'


export class UsuarioService {
    constructor( userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.userRepository = userRepository
    }

    async findById(id) {
        const usuario = await this.userRepository.findById(id);

        if (!usuario) {
          throw new NotFoundError(`Usuario con id ${id} no encontrado`);
        }

        return this.toDTO(usuario);
    };
  
    async create(usuario) {
        const { nombre, email, tipo } = usuario
        
        const existente = await this.userRepository.findByEmail(email)

        if (existente) {
          throw new ConflictError("El mail ya esta registrado")
        }
    
        // Hacerlo de otro forma..
        
        if(tipo == "HUESPED") {
           var tipoUsuario = TipoUsuario.HUESPED
        }

        if(tipo == "ANFITRION") {
           var tipoUsuario = TipoUsuario.ANFITRION
        }
    
  
        const usuarioGuardado = await this.userRepository.save(new Usuario(nombre, email,tipoUsuario))
        console.log(usuarioGuardado);
        
        return this.toDTO(usuarioGuardado)

    };

    toDTO(usuario) {
      return {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        tipoUsuario: usuario.tipoUsuario,
    }
  }
}