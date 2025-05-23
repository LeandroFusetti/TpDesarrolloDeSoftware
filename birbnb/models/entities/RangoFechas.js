export class RangoFechas {
    constructor(fechaInicio, fechaFin) {
        this.fechaInicio = new Date(fechaInicio);
        this.fechaFin = new Date(fechaFin);
    }

    seSuperponeCon(rangoDeFechas) {
        //console.log("seSuperponeCon", this.fechaInicio, this.fechaFin, rangoDeFechas.fechaInicio, rangoDeFechas.fechaFin);
        return this.fechaInicio < rangoDeFechas.fechaFin &&
                this.fechaFin > rangoDeFechas.fechaInicio;
    }

    printRangoFechas() {
        return `desde el ${this.fechaInicio.toLocaleDateString("es-ES")} hasta el ${this.fechaFin.toLocaleDateString("es-ES")}`;
    }
}