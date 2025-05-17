import { FactoryNotificacion } from "../../birbnb/models/entities/FactoryNotificacion.js";
import { Reserva } from "../../birbnb/models/entities/Reserva.js";
import { RangoFechas } from "../../birbnb/models/entities/RangoFechas.js";
import { EstadoReserva } from "../../birbnb/models/entities/EstadoReserva.js";
import { Notificacion } from "../../birbnb/models/entities/Notificacion.js";
import {Alojamiento} from "../../birbnb/models/entities/Alojamiento.js";

describe('Pruebas de la clase FactoryNotificacion y Notificacion', () => {
    let notificacion;
    let factory;
    let reserva;

    beforeEach(() => {
        const alojamiento = new Alojamiento(
            "Ana Gómez",
            "Hotel XYZ",
            "Un hotel cómodo y bien ubicado",
            150,
            "USD",
            "14:00",
            "11:00",
            "Calle Ficticia 123, Ciudad Ejemplo",
            4
        );

        const rangoFechas = new RangoFechas(new Date(2025, 4, 1), new Date(2025, 4, 7));
        reserva = new Reserva(
            new Date(),
            "Juan Pérez",
            2,
            alojamiento,
            rangoFechas,
            100
        );
        
        
    });
    
    test('debería crear una notificación con el mensaje correcto para una reserva confirmada', () => {
        reserva.estado = EstadoReserva.CONFIRMADA;
        
        
        notificacion = new FactoryNotificacion().crearSegunReserva(reserva);
        expect(notificacion.mensaje).toBe("La reserva fue confirmada en Hotel XYZ desde el 1/5/2025 hasta el 7/5/2025");
    });
    test('debería crear una notificación con el mensaje correcto para una reserva a confirmar', () => {
        reserva.estado = EstadoReserva.PENDIENTE;
        notificacion = new FactoryNotificacion().crearSegunReserva(reserva);
        expect(notificacion.mensaje).toBe("Reserva pendiente ha confirmar en Hotel XYZ desde el 1/5/2025 hasta el 7/5/2025");
    });
    test('debería crear una notificación con el mensaje correcto para una reserva a confirmar', () => {
        reserva.estado = EstadoReserva.CANCELADA;
        notificacion = new FactoryNotificacion().crearSegunReserva(reserva);
        expect(notificacion.mensaje).toBe("La reserva ha sido cancelada en Hotel XYZ desde el 1/5/2025 hasta el 7/5/2025");
    });

});




