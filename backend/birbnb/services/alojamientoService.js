import { Alojamiento } from '../models/entities/Alojamiento.js'
import { NotFoundError } from '../errors/AppError.js'

import { Ciudades } from '../models/entities/Ciudad.js';
import { Caracteristicas } from '../models/entities/Caracteristica.js';
import { Monedas } from '../models/entities/Moneda.js';

export class AlojamientoService {
    constructor(alojamientoRepository, userRepository, reservaRepository) {
        this.reservaRepository = reservaRepository
        this.alojamientoRepository = alojamientoRepository
        this.userRepository = userRepository
    }

    async findById(id) {
      const alojamiento = await this.alojamientoRepository.findById(id);

      if (!alojamiento) {
        throw new NotFoundError(`Alojamiento con id ${id} no encontrado`);
      }
      
      return this.toDTO(alojamiento);
    }

    async create(alojamiento) {

        const { anfitrion, nombre, descripcion, precioPorNoche,moneda,horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax,fotos,caracteristicas} = alojamiento

        const alojamientoParaGuardar = new Alojamiento(
          anfitrion, 
          nombre, 
          descripcion, 
          precioPorNoche,
          moneda, 
          horarioCheckIn, horarioCheckOut,
          direccion, 
          cantHuespedesMax, 
          fotos,
          caracteristicas)

        const alojamientoGuardado = await this.alojamientoRepository.save(alojamientoParaGuardar)
        
        return this.toDTO(alojamientoGuardado)
    }

    async findByFiltro(filtros, page, limit) {
        const filtrosLimpios = {};

        for (const clave in filtros) {
            const valor = filtros[clave];
            if (
            valor !== undefined &&
            valor !== null &&
            valor !== '' &&
            !(Array.isArray(valor) && valor.length === 0)
            ) {
            filtrosLimpios[clave] = valor;
            }
        }

        const skip = (page - 1) * limit;
        
        // 1. Contar el total de alojamientos que cumplen el filtro
        const totalAlojamientos = await this.alojamientoRepository.countByFiltro(filtrosLimpios);

        // 2. Buscar los alojamientos paginados
        const alojamientos = await this.alojamientoRepository.findAll(filtrosLimpios, skip, limit);

        // 3. Calcular totalPages
        const totalPages = Math.ceil(totalAlojamientos / limit);

        return {
            page,
            limit,
            totalPages,
            totalResults: totalAlojamientos,
            data: alojamientos.map(alojamiento => this.toDTO(alojamiento))
        };
    }

    toDTO(alojamiento) {
        return {
            id: alojamiento.id,
            anfitrion: {
                id: alojamiento.anfitrion.id,
                nombre: alojamiento.anfitrion.nombre,
                email: alojamiento.anfitrion.email
            },
            nombre: alojamiento.nombre,
            descripcion: alojamiento.descripcion,
            precioPorNoche: alojamiento.precioPorNoche,
            moneda: alojamiento.moneda,
            horarioCheckIn: alojamiento.horarioCheckIn,
            horarioCheckOut: alojamiento.horarioCheckOut,
            direccion: alojamiento.direccion,
            cantHuespedesMax: alojamiento.cantHuespedesMax,
            fotos: alojamiento.fotos,
            caracteristicas: alojamiento.caracteristicas
        };
    }

    getFiltrosDisponibles() {
        return {
            ciudades: Object.values(Ciudades),
            caracteristicas: Object.values(Caracteristicas),
            monedas: Object.values(Monedas)
        };
    }
}