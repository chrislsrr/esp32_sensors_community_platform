import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from '../user/user.module';
import { LocalStrategy } from '../../core/strategy/local.strategy';
import { PassportModule } from '@nestjs/passport';
import { TokenModule } from '../../core/token/token.module';
import { JwtStrategy } from '../../core/strategy/jwt.strategy';

@Module({
  imports: [UserModule, TokenModule, PassportModule],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
