import { Alojamiento } from '../../../birbnb/models/entities/Alojamiento.js'

describe('Alojamiento', () => {
  let alojamiento;

  beforeEach(() => {
    alojamiento = new Alojamiento( 'Iña', 'Domo campestre', 'Reconfortante y amplio', 100, 'USD', '14:00', '11:00', 'Onas 1231', 6, [], ["WIFI"])
    ;
  });
  it('puedenAlojarse: debería permitir si cantidad está dentro del máximo', () => {
    expect(alojamiento.puedenAlojarse(4)).toBe(true);
    expect(alojamiento.puedenAlojarse(9)).toBe(false);
  });

  it('tuPrecioEstaDentroDe: debería validar precio en rango', () => {
    expect(alojamiento.tuPrecioEstaDentroDe(100, 200)).toBe(true);
    expect(alojamiento.tuPrecioEstaDentroDe(50, 99)).toBe(false);
  });

  it('tenesCaracteristica: debería confirmar si tiene una característica', () => {
    expect(alojamiento.tenesCaracteristica('WIFI')).toBe(true);
    expect(alojamiento.tenesCaracteristica('PISCINA')).toBe(false);
  });

  it('agregarReservas: debería agregar correctamente reservas', () => {
    const reservaMock1 = { id: 1 };
    const reservaMock2 = { id: 2 };

    alojamiento.agregarReservas([reservaMock1, reservaMock2]);

    expect(alojamiento.reservas.length).toBe(2);
    expect(alojamiento.reservas).toContain(reservaMock1);
    expect(alojamiento.reservas).toContain(reservaMock2);
  });

  it('estasDisponibleEn: debería verificar si está disponible (sin reservas)', () => {
    const rango = { inicio: '2025-01-01', fin: '2025-01-10' };
    expect(alojamiento.estasDisponibleEn(rango)).toBe(true);
  });

  it('estasDisponibleEn: debería detectar reserva pendiente en fechas y devolver false', () => {
    const rango = { inicio: '2025-01-01', fin: '2025-01-10' };
    const reservaMock = {
      estaPendiente: () => true,
      tieneFechaEntre: (r) => r === rango,
    };

    alojamiento.agregarReservas([reservaMock]);

    expect(alojamiento.estasDisponibleEn(rango)).toBe(false);
  });
});

