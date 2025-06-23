
export class AlojamientoController {

    constructor(AlojamientoService) {
        this.AlojamientoService = AlojamientoService
    }

  
    async createAlojamiento(req, res,next) {

        try {
            
            const alojamiento = await this.AlojamientoService.create(req.body)
            
            res.status(201).json({
                message: "Alojamiento creado",
                alojamiento: alojamiento
            })
        } catch (error) {
            next(error)
        }

    }
    async findById(req, res, next) {
      try {
        const alojamiento = await this.AlojamientoService.findById(req.params.id);
        res.json(alojamiento);
      } catch (error) {
        next(error);
      }
    }

    async findByFiltro(req, res, next) {
        try {

            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit)>10 ? 10 : parseInt(req.query.limit) || 10; // se puede hacer de una forma mejor?

            const filtros = {
                pais: req.query.pais,
                ciudad: req.query.ciudad,
                precioMin: req.query.precioMin,
                precioMax: req.query.precioMax,
                huespedesMin: req.query.huespedesMin,
                caractEspecial: [],
                fechaInicio: req.query.fechaInicio,
                fechaFin: req.query.fechaFin
            };

            if (req.query.caractEspecial) {
                filtros.caractEspecial = req.query.caractEspecial.split(",")
            }
    
            const alojamientos = await this.AlojamientoService.findByFiltro(filtros, page, limit);

            res.status(200).json(alojamientos);
        } catch (error) {
            next(error);
        }
    }

    async getFiltrosDisponibles(req, res, next) {
        try {
            const filtros = this.AlojamientoService.getFiltrosDisponibles();
            res.status(200).json(filtros);
        } catch (error) {
            next(error);
        }
    }
}