export class Alojamiento{
    anfitrion;
    nombre;
    descripcion;
    precioPorNoche;
    moneda;
    horarioCheckIn;
    horarioCheckOut;
    direccion;
    cantHuespedesMax;
    caracteristicas;
    reservas;
    fotos;


    estaDisponibleEn(rangoDeFechas){
        return this.reservas.filter(reserva => reserva.estaAlojadoEnRangoFechas(rangoDeFechas)).length()>=1
    }

    tuPrecioEstaDentroDe(valorMinimo, valorMaximo){
        return this.precioPorNoche>= valorMinimo && this.precioPorNoche <= valorMaximo;
    }

    tenerCaracteristica(caracteristica){
        return this.caracteristicas.includes(caracteristica);
    }

    puedeAlojarse(cantHuespedes){
        return cantHuespedes <= this.cantHuespedesMax
    }

}

export class Reserva{
    fechaDeAlta;
    huespedReservador;
    cantHuespedes;
    alojamiento;
    rangoFechas;
    estado;
    precioPorNoche;

    actualizarEstado(estadoReserva){
        this.estado = estadoReserva
    }
}

export class CambioEstadoReserva{
    fecha
    estado
    reserva
    motivo
    usuario
}

export class Direccion{
    calle
    altura
    ciudad
    lat
    long
}

export class Foto{
    description
    path
}

export class Ciudad{
    nombre
    pais
}

export class Pais{
    nombre
}

export class RangoFechas{
    fechaInicio
    fechaFin
}

export class Usuario{
    nombre
    email
    tipo
}

export const TipoUsuario={
    HUSPED,
    ANFITRION
}

export const Moneda={
    DOLAR_USA,
    PESO_ARG,
    REALES,
}

export const Caracteristica={
    WIFI,
    PISCINA,
    MASCOTA_PERMITIDAS,
    ESTACIONAMIENTO
}

export const EstadoReserva={
    PENDIENTE,
    CONFIRMADA,
    CANCELADA
}