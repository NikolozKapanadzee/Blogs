import { Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  public getUsers() {
    return 'Hello';
  }
  @Post()
  public createUsers() {
    return 'Create User';
  }
}
