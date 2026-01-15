import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { userProvider } from './user.provider';
import { UserController } from './user.controller';

@Module({
  imports: [],
  providers: [UserService, ...userProvider],
  exports: [UserService],
  controllers: [UserController],
})
export class UserModule {}
