import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserService } from './user.service';
import type { UserList, UserServiceController } from 'proto/users';

@Controller()
export class UserController implements UserServiceController {
  constructor(private readonly userService: UserService) {}

  @GrpcMethod('UserService', 'GetFilteredUsers')
  getFilteredUsers(): UserList {
    return this.userService.getFilteredUsers();
  }
}
