import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TokenDto } from '../dto/token.dto';

@Injectable()
export class TokenService {
  constructor(private jwtService: JwtService) {}

  public async generateToken(data): Promise<TokenDto> {
    return { token: await this.jwtService.signAsync(data) };
  }
}
