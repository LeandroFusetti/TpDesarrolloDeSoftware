import { Notificacion } from "../../../birbnb/models/entities/Notificacion.js";
import { FactoryNotificacion } from "../../../birbnb/models/entities/FactoryNotificacion.js";

describe('Notificacion', () => {
    it('debería crearse con los valores correctos', () => {
        const mensaje = 'Mensaje de prueba';
        const usuario = 'usuario123';
        const noti = new Notificacion(mensaje, usuario);

        expect(noti.mensaje).toBe(mensaje);
        expect(noti.usuario).toBe(usuario);
        expect(noti.leida).toBe(false);
        expect(noti.fechaLeida).toBeNull();
        expect(noti.fechaAlta).toBeInstanceOf(Date);
    });

    it('debería marcarse como leída y poner fechaLeida', () => {
        const noti = new Notificacion('msg', 'user');
        noti.marcarComoLeida();

        expect(noti.leida).toBe(true);
        expect(noti.fechaLeida).toBeInstanceOf(Date);
    });
});

describe('FactoryNotificacion', () => {
    it('debería crear una notificación con el mensaje y destinatario dados', () => {
        const mensaje = 'Mensaje de factory';
        const destinatario = 'destino';
        const noti = FactoryNotificacion.crearNotificacion(destinatario, mensaje);

        expect(noti).toBeInstanceOf(Notificacion);
        expect(noti.mensaje).toBe(mensaje);
        expect(noti.usuario).toBe(destinatario);
    });
});