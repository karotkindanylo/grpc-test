import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { UserClient } from './user.client';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'user',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(__dirname, '../users.proto'),
          url: process.env.GRPC_SERVER_URL || 'localhost:50051',
        },
      },
    ]),
  ],
  providers: [UserClient],
  exports: [UserClient],
})
export class UserModule {}
