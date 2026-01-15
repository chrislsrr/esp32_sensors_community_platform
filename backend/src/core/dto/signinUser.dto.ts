import { ApiProperty } from '@nestjs/swagger';

export class SigninUserDto {
  @ApiProperty({
    type: String,
    description: "Email for the user's account",
  })
  email: string;

  @ApiProperty({
    type: String,
    description: 'Password of the user account',
  })
  password: string;
}
