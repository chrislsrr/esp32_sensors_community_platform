import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateSensorValueDto } from '../../core/dto/Sensor/createSensorValue.dto';
import { SensorService } from './sensor.service';
import { SensorType } from './sensor-type.enum';

@ApiTags('Sensor')
@Controller('sensor')
export class SensorController {
  constructor(private readonly sensorService: SensorService) {}

  @Post(':id')
  @ApiBody({
    type: CreateSensorValueDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Sensor data saved',
    type: Boolean,
  })
  @ApiResponse({
    status: 404,
    description: 'Sensor device not found with this name',
  })
  public async createSensorValue(
    @Body() sensorValue: CreateSensorValueDto,
    @Param('id') id: string,
  ): Promise<boolean> {
    return this.sensorService.saveData(sensorValue, id);
  }

  @Get(':id/data')
  @ApiQuery({
    enum: SensorType,
    name: 'type',
  })
  @ApiParam({
    name: 'id',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Return all the value for the sensor by sensor type',
  })
  @ApiResponse({
    status: 400,
    description: 'Sensor name is required or invalid sensor type',
  })
  @ApiResponse({
    status: 404,
    description: 'No device sensor found with this name',
  })
  public async getSensorData(
    @Query('type', ParseIntPipe) queryParam: number,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    if (!id) {
      throw new BadRequestException('Sensor id is required');
    }

    if (!Object.values(SensorType).includes(queryParam)) {
      throw new BadRequestException('Invalid sensor type');
    }

    return this.sensorService.getDataBy(queryParam, id);
  }
}
