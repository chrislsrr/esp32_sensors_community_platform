import { Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupUserDto } from '../../core/dto/signupUser.dto';
import { User } from '../user/user.entity';
import { LocalGuard } from '../../core/guards/local.guard';
import { TokenDto } from '../../core/dto/token.dto';
import { JwtGuard } from '../../core/guards/jwt.guard';
import { ApiBearerAuth, ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SigninUserDto } from '../../core/dto/signinUser.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiBody({
    type: SignupUserDto,
  })
  @ApiResponse({
    status: 201,
    description: 'The record has been successfully created.',
    type: Boolean,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request.',
  })
  public async register(@Request() req): Promise<boolean> {
    const user: SignupUserDto = req.body;
    return this.authService.register(user);
  }

  @UseGuards(LocalGuard)
  @Post('login')
  @ApiBody({
    type: SigninUserDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request: Invalid credential',
  })
  @ApiResponse({
    status: 201,
    description: 'Connection success',
    type: TokenDto,
  })
  public async login(@Request() req): Promise<TokenDto> {
    const user: User = req.user;
    return this.authService.login(user);
  }

  @UseGuards(JwtGuard)
  @Get('')
  @ApiBearerAuth('token')
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 200,
    description: 'Boolean if user is log or not',
    type: Boolean,
  })
  public async isLog(@Request() req): Promise<boolean> {
    if (req.user !== null) {
      return true;
    }
  }
}
