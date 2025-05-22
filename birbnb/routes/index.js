import { registrarReservaRutas } from './reservaRoutes.js';
import { registrarRutasNotificacion } from './notificacionRoutes.js';

export function configureRoutes(app, getController) {
    registrarReservaRutas(app, getController)
    registrarRutasNotificacion(app, getController)
} 

