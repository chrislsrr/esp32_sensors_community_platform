import { ApiProperty } from '@nestjs/swagger';

export class EditBridgeDeviceDto {
  @ApiProperty({
    type: String,
    description: 'functional name for the bridgeDevice',
    nullable: true,
  })
  functionalName?: string;

  @ApiProperty({
    type: Number,
    description: 'latitude data',
    nullable: true,
  })
  latitude?: number;

  @ApiProperty({
    type: Number,
    description: 'longitude data',
    nullable: true,
  })
  longitude?: number;
}
