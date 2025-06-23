import { AlojamientoController } from "../controllers/alojamientoController.js"

export function registrarAlojamientoRutas(app, getController) {

    app.post("/alojamientos",(req,res,next)=>{
        getController(AlojamientoController).createAlojamiento(req,res,next)
    });
	app.get("/alojamientos/:id",(req,res,next)=>{ 
		getController(AlojamientoController).findById(req,res,next)
	});

	app.get("/alojamientos", (req, res, next) => {
		getController(AlojamientoController).findByFiltro(req, res, next);
	});

	app.get("/alojamientos-filtros", (req, res, next) => {
        getController(AlojamientoController).getFiltrosDisponibles(req, res, next);
    });
}