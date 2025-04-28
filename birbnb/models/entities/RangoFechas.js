export class RangoFechas {
    constructor(fechaInicio, fechaFin) {
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
    }

    seSuperponeCon(rangoDeFechas) {
        return this.fechaInicio < rangoDeFechas.fechaFin &&
                this.fechaFin > rangoDeFechas.fechaInicio;
    }

    printRangoFechas() {
        return ` desde ${this.fechaInicio} hasta ${this.fechaFin}`;
    }
}