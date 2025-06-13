
export class UserController {

    constructor(UsuarioService) {
        this.UsuarioService = UsuarioService
    }

    async findById(req, res, next) {
      try {
        const usuario = await this.UsuarioService.findById(req.params.id);
        res.json(usuario);
      } catch (error) {
        next(error);
      }
    }
    
    
    async createUsuario(req, res, next) {
        try {
            const usuario = await this.UsuarioService.create(req.body)
            res.status(201).json({
                message: "Usuario creado",
                usuario: usuario
            })
        } catch (error) {
            next(error)
        }

    }

}