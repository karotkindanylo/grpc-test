import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { USER_SERVICE_NAME, type UserServiceClient } from 'proto/users';

@Injectable()
export class UserClient implements OnModuleInit {
  private userServiceClient: UserServiceClient;

  constructor(@Inject('user') private client: ClientGrpc) {}

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClient>(USER_SERVICE_NAME);
  }

  async fetchUsers() {
    const res$ = this.userServiceClient.getFilteredUsers({});
    res$.subscribe((res) => {
      console.log('Filtered Users:', res.users);
    });
  }
}
