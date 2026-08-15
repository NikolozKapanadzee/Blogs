import {
  BadGatewayException,
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dtos/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private UserRepository: Repository<User>,
  ) {}

  async createUser(createUserDto: CreateUserDto) {
    const existUser = await this.UserRepository.findOne({
      where: { email: createUserDto.email },
    });
    if (existUser) {
      throw new BadRequestException('User Already Exists');
    }
    let newUser = this.UserRepository.create(createUserDto);
    newUser = await this.UserRepository.save(newUser);
    return {
      user: newUser,
      text: 'User Has Created Successfully',
    };
  }
}
