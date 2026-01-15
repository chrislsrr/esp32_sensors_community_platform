import { ApiProperty } from '@nestjs/swagger';

export class CreateSensorDeviceDto {
  @ApiProperty({
    type: String,
    description: 'functional name for the sensorDevice',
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
