import { Reserva } from '../../../birbnb/models/entities/Reserva.js';
import { ConflictError } from '../../../birbnb/errors/AppError.js';
import jest from 'jest-mock';

describe('Reserva (Dominio)', () => {
  let reserva;
  let alojamientoMock;
  let rangoFechasMock;
  let huespedMock;

  beforeEach(() => {
    huespedMock = { id: 1, nombre: 'Juan' };

    rangoFechasMock = {
      fechaInicio: '2025-06-01',
      fechaFin: '2025-06-05',
      seSuperponeCon: jest.fn().mockReturnValue(true),
    };

    alojamientoMock = {
      puedenAlojarse: jest.fn().mockReturnValue(true),
      anfitrion: { id: 2, nombre: 'Ana' },
    };

    reserva = new Reserva(
      new Date(),
      huespedMock,
      2,
      alojamientoMock,
      rangoFechasMock,
      100
    );
  });

  it('tieneFechaEntre: debería devolver true si las fechas se superponen', () => {
    const otroRango = {};
    const result = reserva.tieneFechaEntre(otroRango);
    expect(rangoFechasMock.seSuperponeCon).toHaveBeenCalledWith(otroRango);
    expect(result).toBe(true);
  });

  it('actualizarCantidadHuespedes: debería actualizar si la cantidad es válida', () => {
    alojamientoMock.puedenAlojarse.mockReturnValue(true);
    reserva.actualizarCantidadHuespedes(3);
    expect(reserva.cantHuespedes).toBe(3);
  });

  it('actualizarCantidadHuespedes: debería lanzar error si la cantidad es inválida', () => {
    alojamientoMock.puedenAlojarse.mockReturnValue(false);
    expect(() => {
      reserva.actualizarCantidadHuespedes(10);
    }).toThrow(ConflictError);
  });

  it('pasoFechaInicial: debería detectar si la fecha de inicio ya pasó', () => {
    reserva.rangoFechas.fechaInicio = '2000-01-01';
    expect(reserva.pasoFechaInicial()).toBe(true);
  });

  it('notificacionAlHuesped: debería crear notificación para el huésped', () => {
    const notificacion = reserva.notificacionAlHuesped('Tu reserva fue confirmada');
    expect(notificacion.usuario).toBe(huespedMock);
  });

  it('notificacionAlAnfitrion: debería crear notificación para el anfitrión', () => {
    const notificacion = reserva.notificacionAlAnfitrion('Tienes una nueva reserva');
    expect(notificacion.usuario).toBe(alojamientoMock.anfitrion);
  });

  it('estaPendiente: debería devolver true si el estado es PENDIENTE', () => {
    expect(reserva.estaPendiente()).toBe(true);
  });

});
