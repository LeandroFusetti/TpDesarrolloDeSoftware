export class Notificacion {
    constructor(mensaje, usuario) {
        this.mensaje = mensaje;
        this.usuario = usuario;
        this.fechaAlta = new Date();
        this.leida = false;
        this.fechaLeida = false
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date();
    }

    fueLeida() {
        return this.fechaLeida;
    }
}