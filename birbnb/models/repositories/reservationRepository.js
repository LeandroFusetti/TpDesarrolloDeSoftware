import { Reserva } from '../entities/Reserva.js';

export class ReservationRepository {
    reservations = [];

    save(reservation) {
        reservation.id = this.reservations.length + 1; 
        this.reservations.push(reservation);
        return reservation;
    }
    
}