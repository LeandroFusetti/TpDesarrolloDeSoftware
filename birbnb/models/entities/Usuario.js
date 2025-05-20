export class Usuario {
    id; 
    
    constructor(nombre, email, tipoUsuario) {
        this.nombre = nombre;
        this.email = email;
        this.tipoUsuario = tipoUsuario;
        this.reservas=[];
    }
    agregarReserva(reserva){
        this.reservas.push(reserva)
    }
}