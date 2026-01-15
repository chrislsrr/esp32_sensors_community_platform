import { ApiProperty } from '@nestjs/swagger';
import { SensorValueDto } from './sensorValue.dto';

export class CreateSensorValueDto {
  @ApiProperty({
    type: SensorValueDto,
    isArray: true,
    description: 'All the data from sensor device',
  })
  data: SensorValueDto[];

  @ApiProperty({
    type: Number,
    description: 'Remaining battery of sensor device',
  })
  battery: number;
}
