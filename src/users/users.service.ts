import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  findAll() {
    return [
      {
        firstName: 'John',
        email: 'john@gmail.com',
      },
      {
        firstName: 'Mark',
        email: 'mark@gmail.com',
      },
      {
        firstName: 'Luke',
        email: 'luke@gmail.com',
      },
      {
        firstName: 'Matthew',
        email: 'matthew@gmail.com',
      },
    ];
  }
  findById(id: number) {
    return {
      id: 1,
      firstName: 'John',
      email: 'john@gmail.com',
    };
  }
}
