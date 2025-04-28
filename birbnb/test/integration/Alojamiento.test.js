import { Alojamiento } from '../../models/entities/Alojamiento.js';
import { Reserva } from '../../models/entities/Reserva.js';
import { RangoFechas } from '../../models/entities/RangoFechas.js';
import { EstadoReserva } from '../../models/entities/EstadoReserva.js';

describe('Alojamiento', () => {

    let alojamiento;

    beforeEach(() => {
        // Setup inicial para cada prueba
        alojamiento = new Alojamiento('Facu', 'Casa en la playa', 'Casa con vista al mar', 100, 'USD', '14:00', '11:00', 'LaAldofina 123', 4);
    });

    test('debería estar disponible si no hay reservas', () => {
        const rangoDeFechas = new RangoFechas('2023-05-01', '2023-05-07');

        expect(alojamiento.estasDisponibleEn(rangoDeFechas)).toBe(true); // No hay reservas, siempre disponible
    });

    test('debería no estar disponible si hay una reserva confirmada que se solapa', () => {
        const reserva = new Reserva('2023-04-01', 'Carlos', 2, alojamiento, new RangoFechas('2023-05-01', '2023-05-07'), 100);
        reserva.estado = EstadoReserva.CONFIRMADA;

        alojamiento.reservas.push(reserva);
        const rangoDeFechas = new RangoFechas('2023-05-03', '2023-05-06');

        expect(alojamiento.estasDisponibleEn(rangoDeFechas)).toBe(false); // Se solapan con la reserva confirmada
    });

    test('debería estar disponible si hay una reserva no confirmada que se solapa', () => {
        const reserva = new Reserva('2023-04-01', 'Carlos', 2, alojamiento, new RangoFechas('2023-05-01', '2023-05-07'), 100);
        reserva.estado = EstadoReserva.PENDIENTE; // Reserva no confirmada

        alojamiento.reservas.push(reserva);
        const rangoDeFechas = new RangoFechas('2023-05-03', '2023-05-06');

        expect(alojamiento.estasDisponibleEn(rangoDeFechas)).toBe(true); // La reserva no está confirmada, entonces está disponible
    });

    test('debería estar disponible si hay varias reservas no confirmadas que no se solapan', () => {
        const reserva1 = new Reserva('2023-04-01', 'Carlos', 2, alojamiento, new RangoFechas('2023-05-01', '2023-05-07'), 100);
        reserva1.estado = EstadoReserva.PENDIENTE; // Reserva no confirmada
        const reserva2 = new Reserva('2023-04-02', 'Maria', 2, alojamiento, new RangoFechas('2023-06-01', '2023-06-07'), 120);
        reserva2.estado = EstadoReserva.PENDIENTE; // Otra reserva no confirmada

        alojamiento.reservas.push(reserva1, reserva2);
        const rangoDeFechas = new RangoFechas('2023-05-08', '2023-05-10');

        expect(alojamiento.estasDisponibleEn(rangoDeFechas)).toBe(true); // Ninguna reserva se solapa, debe estar disponible
    });

    test('debería no estar disponible si alguna reserva confirmada se solapa con las fechas', () => {
        const reserva1 = new Reserva('2023-04-01', 'Carlos', 2, alojamiento, new RangoFechas('2023-05-01', '2023-05-07'), 100);
        reserva1.estado = EstadoReserva.CONFIRMADA; // Reserva confirmada
        const reserva2 = new Reserva('2023-04-02', 'Maria', 2, alojamiento, new RangoFechas('2023-06-01', '2023-06-07'), 120);
        reserva2.estado = EstadoReserva.PENDIENTE; // Reserva no confirmada

        alojamiento.reservas.push(reserva1, reserva2);
        const rangoDeFechas = new RangoFechas('2023-05-03', '2023-05-06');

        expect(alojamiento.estasDisponibleEn(rangoDeFechas)).toBe(false); // La reserva confirmada se solapa
    });

});
