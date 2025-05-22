import { registrarAlojamientoRutas } from './alojamientoRoutes.js';
import { registrarReservaRutas } from './reservaRoutes.js';

export function configureRoutes(app, getController) {
    registrarReservaRutas(app, getController)
    registrarAlojamientoRutas(app,getController)
} 

