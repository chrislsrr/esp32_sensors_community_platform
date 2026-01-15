import { ApiProperty } from '@nestjs/swagger';

export class SignupUserDto {
  @ApiProperty({
    type: String,
    description: "Username for the user's profile",
  })
  username: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;
}
