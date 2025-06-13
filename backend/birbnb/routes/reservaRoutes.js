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

    /* 
    
    app.get("/categories", (req, res, next) =>
        getController(CategoryController).findAll(req, res, next)
    );

    app.get("/categories/:id", (req, res, next) =>
        getController(CategoryController).findById(req, res, next)
    );

    app.post("/categories", (req, res, next) =>
        getController(CategoryController).create(req, res, next)
    );

    app.delete("/categories/:id", (req, res, next) =>
        getController(CategoryController).delete(req, res, next)
    );

    */
} 

 