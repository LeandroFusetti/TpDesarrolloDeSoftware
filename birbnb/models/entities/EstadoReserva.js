
export const EstadoReserva = {
    PENDIENTE: "PENDIENTE",
    CONFIRMADA: "CONFIRMADA",
    CANCELADA: "CANCELADA"
};

/*
export class EstadoReserva {

    constructor() { }

    static fromString(str) {
        switch (str) {
            case 'CONFIRMADA': return new Confirmada();
            case 'CANCELADA': return new Cancelada();
            case 'PENDIENTE': return new Pendiente();
            default: throw new Error('Estado desconocido');
        }
    }

    static verNombreDeClase() {
        console.log(className(this));
    }

    confirmarReserva(reserva) {
        reserva.estado = Confirmada
        // crear noti
    }
}

export class Pendiente extends EstadoReserva {
    toString() { return 'PENDIENTE'; }
}

export class Confirmada extends EstadoReserva {
    toString() { return 'CONFIRMADA'; }
    
    confirmarReserva(reserva) { // override
        throw new ConflictError ("No se puede confirmar una reserva que ya esta confirmada")
    }
}

export class Cancelada extends EstadoReserva {
    toString() { return 'CANCELADA'; }

    confirmarReserva(reserva) { // override
        throw new ConflictError ("No se puede confirmar una reserva que esta cancelada")
    }
} 

*/