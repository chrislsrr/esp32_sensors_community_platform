import { ApiProperty } from '@nestjs/swagger';

export class EditSensorDeviceDto {
  @ApiProperty({
    type: String,
    description: 'functional name for the sensorDevice',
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
