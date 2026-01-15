import { ApiProperty } from '@nestjs/swagger';
import { SensorType } from '../../../modules/sensor/sensor-type.enum';

export class SensorValueDto {
  @ApiProperty({
    enum: SensorType,
    example: SensorType.DECIBEL,
    description: 'Sensor type',
  })
  type: SensorType;

  @ApiProperty({
    type: String,
    description: 'Sensor model',
  })
  sensor_model: string;

  @ApiProperty({
    type: Number,
    description: 'Value from sensor',
  })
  value: number;
}
