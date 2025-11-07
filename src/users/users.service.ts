import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        {
            id: 1, name: 'Harsh Dagar', email: 'harshdagar@gmail.com'
        },
        {
            id: 1, name: 'Harshita', email: 'harshita@gmail.com'
        }
    ];

    findAll() {
        return this.users;
    }

    findById(id: Number) {
        return this.users.find(user=>user.id === id)
    }

}
