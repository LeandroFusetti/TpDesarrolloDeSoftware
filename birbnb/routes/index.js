import { registrarReservaRutas } from './reservaRoutes.js';
import { registrarUsuarioRutas } from './usuarioRutas.js';
import { registrarAlojamientoRutas } from './alojamientoRutas.js';

export function configureRoutes(app, getController) {
    registrarReservaRutas(app, getController)
    registrarUsuarioRutas(app,getController)
    registrarAlojamientoRutas(app,getController)
} 

