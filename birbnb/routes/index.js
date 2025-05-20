import { registrarReservaRutas } from './reservaRoutes.js';
import { registrarUsuarioRutas } from './usuarioRutas.js';

export function configureRoutes(app, getController) {
    registrarReservaRutas(app, getController)
    registrarUsuarioRutas(app,getController)

} 

