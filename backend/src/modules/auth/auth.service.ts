import { BadRequestException, Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';
import { User } from '../user/user.entity';
import { SignupUserDto } from '../../core/dto/signupUser.dto';
import { TokenService } from '../../core/token/token.service';
import { TokenDto } from '../../core/dto/token.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly tokenService: TokenService,
  ) {}

  public async validateUser(email: string, passwd: string) {
    const user: User = await this.userService.findOneByEmail(email);
    if (user === null) {
      return null;
    }

    const match = await this.comparePassword(passwd, user.password);
    if (!match) {
      return null;
    }
    return user['dataValues'];
  }

  public async register(user: SignupUserDto): Promise<boolean> {
    if (
      user.username === undefined ||
      user.email === undefined ||
      user.password === undefined
    ) {
      throw new BadRequestException('Invalid request');
    }
    const buf: User = await this.userService.findOneByEmail(user.email);
    if (buf !== null) {
      throw new BadRequestException('Email already used');
    } else {
      const pass = await this.hashPassword(user.password);
      const newUser = await this.userService.create({
        ...user,
        password: pass,
      });

      if (newUser !== null) {
        return true;
      } else {
        throw new BadRequestException('We cant saved new user');
      }
    }
  }

  public async login(user: User): Promise<TokenDto> {
    return this.tokenService.generateToken(user);
  }

  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  private async comparePassword(enteredPassword: string, dbPassword: string) {
    return bcrypt.compare(enteredPassword, dbPassword);
  }
}
