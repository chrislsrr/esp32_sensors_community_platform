import { ApiProperty } from '@nestjs/swagger';

export class TokenDto {
  @ApiProperty({
    type: String,
    description: 'Token contains user information',
    example:
      'eyJhbGciOiJiUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImJvYnlAbWFpbC5jb20iLCJwYXNzd29yZCI6IjEyMzRhemVydHkiLCJpYXQiOjE2ODQxMzgxNTMsImV4cCI6MTY4NDMxMDk1M30.aVC2PFUBlMQeR_15Y2eYiNevhbExjem-O03Nzv4Wcn8',
  })
  token: string;
}
