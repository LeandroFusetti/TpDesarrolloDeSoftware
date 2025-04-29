import { Reserva } from "./Reserva";
import { FactoryNotificacion } from "./FactoryNotificacion";
export const TipoUsuario = {
    HUESPED : "HUESPED",
    ANFITRION: "ANFITRION"
};

/*
export class UsuarioHusped extends Usuario{
    constructor(nombre, mail){
        super(nombre,mail)
        this.tipo = TipoUsuario.HUESPED
    }
    realizarReserva(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche){
        
        const reserva= new Reserva(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche)
        
        return new FactoryNotificacion.crearSegunReserva(reserva)
    }
}

export class UsuarioAnfitrion extends Usuario{
    constructor(nombre, mail){
        super(nombre,mail)
        this.tipo = TipoUsuario.ANFITRION
    }

    aceptarReserva(){

    }
}*/