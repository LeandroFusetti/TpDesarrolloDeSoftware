import { ReservationController } from "../controllers/reservationController.js";

export function registrarReservaRutas(app, getController) {

        app.post("/reservas", (req,res,next) => {
            getController(ReservationController).create(req,res,next)
        })

        app.get("/reservas", (req,res,next) => {
            getController(ReservationController).findAll(req,res,next)
        })

        app.patch("/reservas/:id", (req,res,next) => {
            getController(ReservationController).update(req,res,next)
        })
        
        app.put("/reservas/:id", (req,res,next) => {
            getController(ReservationController).update(req,res,next)
        })
}