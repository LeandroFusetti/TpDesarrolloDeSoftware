

export class UserRepository {
    users = [];

    save(user) {
        user.id = this.users.length + 1; 
        this.users.push(user);
        return user;
    }
    
    findById(id) {
        return this.users.find(user => user.id === id);
    }
}