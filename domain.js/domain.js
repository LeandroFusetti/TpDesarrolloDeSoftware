class Alojamiento{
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

class Reserva{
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