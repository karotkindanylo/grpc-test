import { Module, OnModuleInit } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { UserClient } from './user/user.client';

@Module({
  imports: [UserModule],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly userClient: UserClient) {}

  async onModuleInit() {
    await this.userClient.fetchUsers();
  }
}
