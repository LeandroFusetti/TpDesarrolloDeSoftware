export class AlojamientoRepository {
    alojamientos = [];

    save(alojamiento) {
        alojamiento.id = this.alojamientos.length + 1; 
        this.alojamientos.push(alojamiento);
        return alojamiento;
    }   

    findById(id) {
        return this.alojamientos.find(alojamiento => alojamiento.id === id);
    }
}