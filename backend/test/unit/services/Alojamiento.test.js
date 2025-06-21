import { AlojamientoService } from "../../../birbnb/services/AlojamientoService.js";
import jest from 'jest-mock';

describe('AlojamientoService', () => {
  let alojamientoService;
  let alojamientoRepositoryMock;
  let userRepositoryMock;
  let reservaRepositoryMock;

  beforeEach(() => {
    alojamientoRepositoryMock = {
      findById: jest.fn(),
      save: jest.fn(),
      findAll: jest.fn(),
      countByFiltro: jest.fn().mockResolvedValue(1),
    };

    alojamientoService = new AlojamientoService(
      alojamientoRepositoryMock,
      userRepositoryMock,
      reservaRepositoryMock
    );
  });

  describe('create', () => {
    it('debería crear y guardar un alojamiento', async () => {
      const nuevoAlojamientoData = {
        anfitrion: { id: 10, nombre: 'Ana' },
        nombre: 'Depto nuevo',
        descripcion: 'Cómodo y moderno',
        precioPorNoche: 120,
        moneda: 'USD',
        horarioCheckIn: '15:00',
        horarioCheckOut: '12:00',
        direccion: 'Av Siempre Viva 742',
        cantHuespedesMax: 3,
        caracteristicas: ['WiFi'],
      };

      const alojamientoGuardado = { id: 1, ...nuevoAlojamientoData };
      alojamientoRepositoryMock.save.mockResolvedValue(alojamientoGuardado);

      const result = await alojamientoService.create(nuevoAlojamientoData);

      expect(alojamientoRepositoryMock.save).toHaveBeenCalled();
      expect(result).toEqual(alojamientoGuardado);
    });
  });

  describe('findByFiltro', () => {
    it('debería devolver alojamientos filtrados con paginación', async () => {
      const filtros = {
        nombre: 'Depto',
        moneda: 'USD',
        caracteristicas: '',
        precioPorNocheMin: undefined,
      };
      const page = 2;
      const limit = 5;

      const alojamientosMock = [
        {
          id: 1,
          anfitrion: { id: 10, nombre: 'Ana' },
          nombre: 'Depto 1',
          descripcion: 'Bonito',
          precioPorNoche: 100,
          moneda: 'USD',
          horarioCheckIn: '14:00',
          horarioCheckOut: '11:00',
          direccion: 'Calle Falsa 123',
          cantHuespedesMax: 4,
          caracteristicas: ['WiFi', 'TV'],
        },
        // más alojamientos si querés
      ];

      alojamientoRepositoryMock.findAll.mockResolvedValue(alojamientosMock);

      const result = await alojamientoService.findByFiltro(filtros, page, limit);

      // Verifica que se hayan limpiado filtros vacíos
      expect(alojamientoRepositoryMock.findAll).toHaveBeenCalledWith(
        { nombre: 'Depto', moneda: 'USD' },
        (page - 1) * limit,
        limit
      );

      expect(result).toEqual({
        page,
        limit,
        totalPages: 1,
        totalResults: 1,
        data: alojamientosMock.map(a => ({
          id: a.id,
          anfitrion: a.anfitrion,
          nombre: a.nombre,
          descripcion: a.descripcion,
          precioPorNoche: a.precioPorNoche,
          moneda: a.moneda,
          horarioCheckIn: a.horarioCheckIn,
          horarioCheckOut: a.horarioCheckOut,
          direccion: a.direccion,
          cantHuespedesMax: a.cantHuespedesMax,
          caracteristicas: a.caracteristicas,
          fotos: a.fotos
        })),
      });
    });
  });
});
