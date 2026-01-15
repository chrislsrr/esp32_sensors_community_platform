import { ApiProperty } from '@nestjs/swagger';

export class CreateBridgeDeviceDto {
  @ApiProperty({
    type: String,
    description: 'functional name for the bridgeDevice',
  })
  functionalName: string;

  @ApiProperty({
    type: Number,
    description: 'latitude data',
  })
  latitude: number;

  @ApiProperty({
    type: Number,
    description: 'longitude data',
  })
  longitude: number;
}
