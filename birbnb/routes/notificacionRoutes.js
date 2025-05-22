import { NotificacionController } from "../controllers/notificacionController.js";

export function registrarRutasNotificacion(app, getController) {
    
    app.get("/healthcheckNotificacion", (req, res, next) => {
            return res.status(200).json({ status: "OK" });
        });

    // Endpoint para obtener la lista de notificaciones sin leer de un usuario.
    // Endpoint para obtener la lista de notificaciones leídas de un usuario.
    // Mismo endpoint pero cambiando un filtro en la query.
    // "/usuarios/:id/notificaciones?leidas=true"
    // "/usuarios/:id/notificaciones?leidas=false"

    app.get("/usuarios/:id/notificaciones", (req, res, next) => 
        getController(NotificacionController).obtenerNotificacionesDeUsuario(req, res, next) // OK
    );

    // Endpoint para marcar una notificación como leída.
    app.patch("/notificaciones/:id", (req, res, next) =>
        // aca doy por hecho que no hay otras modificaciones que se le hacen
        //getController(CategoryController).marcarComoLeida(req, res, next) 

        // si puede haber otras modificaciones -> en el body pongo {estado: cancelada} o algo asi
        //getController(CategoryController).actualizarNotificacion(req, res, next)

        { return res.status(200).json({ status: "OK" }); } // ToDo

    );
} 