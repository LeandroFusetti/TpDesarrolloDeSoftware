import { NotificacionController } from "../controllers/notificacionController.js";

export function registrarRutasNotificacion(app, getController) {

    // ENDPOINT: obtener notificaciones
    // filtros: 
    //      usuario -> ID
    //      leida -> true/false
    app.get("/notificaciones", (req, res, next) => 
        getController(NotificacionController).findAll(req, res, next) // OK
    );

    // ENDPOINT: marcar leida una notificacion
    app.patch("/notificaciones/:id", (req, res, next) =>
        getController(NotificacionController).marcarComoLeida(req, res, next)
    );
} 