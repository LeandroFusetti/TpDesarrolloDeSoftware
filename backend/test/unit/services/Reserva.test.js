import { ReservationService } from "../../../birbnb/services/ReservationService.js";
import { NotFoundError } from '../../../birbnb/errors/AppError.js';
import jest from 'jest-mock';

describe('ReservationService', () => {
  let service;
  let alojamientoRepo;
  let userRepo;
  let reservaRepo;
  let notificacionRepo;

  beforeEach(() => {
    alojamientoRepo = { findById: jest.fn() };
    userRepo = { findById: jest.fn() };
    reservaRepo = { save: jest.fn(), 
      findAll: jest.fn(), 
      findById: jest.fn(),
      update: jest.fn() };
    notificacionRepo = { save: jest.fn() };

    service = new ReservationService(alojamientoRepo, userRepo, reservaRepo, notificacionRepo);
  });

  it('create: lanza error si el alojamiento no existe', async () => {
    alojamientoRepo.findById.mockResolvedValue(null);
    userRepo.findById.mockResolvedValue({ id: 1 });

    const data = {
      alojamiento: 123,
      huespedReservador: 1,
      cantHuespedes: 2,
      rangoFechas: { fechaInicio: '2025-07-01', fechaFin: '2025-07-05' },
    };

    await expect(service.create(data)).rejects.toThrow(NotFoundError);
    expect(alojamientoRepo.findById).toHaveBeenCalledWith(123);
  });

  it('update: actualiza cantidad de huÃ©spedes correctamente', async () => {
    const mockReserva = {
      id: 1,
      cantHuespedes: 2,
      rangoFechas: { fechaInicio: '2025-07-01', fechaFin: '2025-07-05' },
      actualizarCantidadHuespedes: jest.fn(),
      alojamiento: 10,
    };

    const mockAlojamiento = {
      estasDisponibleEn: jest.fn().mockReturnValue(true),
    };

    reservaRepo.findById
      .mockResolvedValueOnce(mockReserva) // original reserva
      .mockResolvedValueOnce(mockReserva); // reserva actualizada

    alojamientoRepo.findById.mockResolvedValueOnce(mockAlojamiento);
    reservaRepo.save.mockResolvedValueOnce(mockReserva);

    const result = await service.update(1, { cantHuespedes: 4 });

    expect(mockReserva.actualizarCantidadHuespedes).toHaveBeenCalledWith(4);
    expect(reservaRepo.update).toHaveBeenCalledWith(mockReserva);
  });
});