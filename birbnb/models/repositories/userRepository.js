
import { UserModel } from '../schemas/usuarioSchema.js';
export class UserRepository {
 
/*
    save(user) {
        user.id = this.users.length + 1; 
        this.users.push(user);
        return user;
    }
    
    findById(id) {
        return this.users.find(user => user.id === id);
    }

    */
    constructor(){
           this.model=UserModel
       }
   
       async save(usuario){
          const query = usuario.id ? { _id: usuario.id } : { _id: new this.model()._id };
           return await this.model.findOneAndUpdate(
               query,
               usuario,
               { 
                   new: true, 
                   runValidators: true,
                   upsert: true
               }
           )
   
}

    async findById(id){
        return await this.model.findById(id)
    }

    async saveReservation(reserva){
         const query = reserva.id ? { _id: reserva.id } : { _id: new this.model()._id };
           return await this.model.findOneAndUpdate(
               query,
               reserva,
               { 
                   new: true, 
                   runValidators: true,
                   upsert: true
               }
           )
    }


}