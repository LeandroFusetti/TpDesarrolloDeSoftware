import { registrarReservaRutas } from './reservaRoutes.js';

export function configureRoutes(app, getController) {
    registrarReservaRutas(app, getController)
} 

