export const EstadoReserva = {
    PENDIENTE: "PENDIENTE",
    CONFIRMADA: "CONFIRMADA",
    CANCELADA: "CANCELADA"
};

/* 
export class Estado {
    constructor() {}

    confirmarReserva(reserva) {
        reserva.estado = Confirmada
        // crear noti
    }
}

export class Pendiente extends Estado {
    
}

export class Confirmada extends Estado {
    
    confirmarReserva(reserva) { // override
        throw new ConflictError ("No se puede confirmar una reserva que ya esta confirmada")
    }
}

export class Cancelada extends Estado {

    confirmarReserva(reserva) { // override
        throw new ConflictError ("No se puede confirmar una reserva que esta cancelada")
    }
} */