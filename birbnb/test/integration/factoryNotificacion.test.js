import { FactoryNotificacion } from "../../models/entities/FactoryNotificacion.js";
import { Reserva } from "../../models/entities/Reserva.js";
import { RangoFechas } from "../../models/entities/RangoFechas.js";
import { EstadoReserva } from "../../models/entities/EstadoReserva.js";
import { Notificacion } from "../../models/entities/Notificacion.js";
import {Alojamiento} from "../../models/entities/Alojamiento.js";

describe('Pruebas de la clase FactoryNotificacion y Notificacion', () => {

    it('debería crear una notificación con el mensaje correcto para una reserva confirmada', () => {
        const alojamiento = new Alojamiento(
            "Ana Gómez",  // anfitrión
            "Hotel XYZ",  // nombre
            "Un hotel cómodo y bien ubicado",  // descripción
            150,  // precio por noche
            "USD",  // moneda
            "14:00",  // horarioCheckIn
            "11:00",  // horarioCheckOut
            "Calle Ficticia 123, Ciudad Ejemplo",  // dirección
            4  // cantidad máxima de huéspedes
        );

        const rangoFechas = new RangoFechas(new Date(2025, 4, 1), new Date(2025, 4, 7));
        const reserva = new Reserva(
            new Date(),
            "Juan Pérez",
            2,
            alojamiento,
            rangoFechas,
            100
        );

        reserva.estado = EstadoReserva.CONFIRMADA;

        const factory = new FactoryNotificacion();
        const notificacion = factory.crearSegunReserva(reserva);

        expect(notificacion.mensaje).toBe("Tu reserva fue confirmada. " +
            "en Hotel XYZ  desde  Sun May 01 2025 00:00:00 GMT+0000 (Coordinated Universal Time) " +
            "hasta Sat May 07 2025 00:00:00 GMT+0000 (Coordinated Universal Time)");
    });
});
