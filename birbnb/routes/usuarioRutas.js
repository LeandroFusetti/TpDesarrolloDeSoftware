import { UserController } from "../controllers/userController.js"


export function registrarUsuarioRutas(app, getController) {

        app.post("/usuarios",(req,res,next)=>{
        getController(UserController).createUsuario(req,res,next)
        
    })
    app.get("/usuarios/:id",(req,res,next)=>{
        
        getController(UserController).findById(req,res,next)
    })

}