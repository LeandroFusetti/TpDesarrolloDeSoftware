
export class AlojamientoController {

    constructor(AlojamientoService) {
        this.AlojamientoService = AlojamientoService
    }

  
    async createAlojamiento(req, res,next) {

        try {
            
            const alojamiento = await this.AlojamientoService.create(req.body)
            
            res.status(201).json({
                message: "Alojamiento creado",
                reserva: alojamiento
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

}