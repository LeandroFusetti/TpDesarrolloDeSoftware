export class Alojamiento {
    id; 
    
    constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax, fotos,caracteristicas) {
        this.anfitrion = anfitrion;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precioPorNoche = precioPorNoche;
        this.moneda = moneda;
        this.horarioCheckIn = horarioCheckIn;
        this.horarioCheckOut = horarioCheckOut;
        this.direccion = direccion;
        this.cantHuespedesMax = cantHuespedesMax;

        this.reservas = [];
        this.fotos = fotos || [];
        this.caracteristicas = caracteristicas || [];
    }

    estasDisponibleEn(rangoDeFechas) {
        
        
        return !this.reservas.some(res =>
            res.estaPendiente() && res.tieneFechaEntre(rangoDeFechas)
         )
    }

    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return this.precioPorNoche <= valorMaximo && this.precioPorNoche >= valorMinimo;
    }

    tenesCaracteristica(caracteristica) {
        return this.caracteristicas.includes(caracteristica);
    }

    puedenAlojarse(cantHuespedes) {
        return cantHuespedes <= this.cantHuespedesMax;
    }

    agregarReservas(reservas) {
        reservas.forEach(reserva => {
            this.reservas.push(reserva)
        });
        
    }
}