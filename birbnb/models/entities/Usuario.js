export class Usuario {
    id; 
    
    constructor(nombre, email, tipoUsuario) {
        this.nombre = nombre;
        this.email = email;
        this.tipoUsuario = tipoUsuario;
    }

    esFeliz() {
        return true;
    }
}