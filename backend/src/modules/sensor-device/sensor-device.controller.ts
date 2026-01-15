import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { SensorDeviceService } from './sensor-device.service';
import { JwtGuard } from '../../core/guards/jwt.guard';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateSensorDeviceDto } from '../../core/dto/sensorDevice/createSensorDevice.dto';
import { SensorDevice } from './sensor-device.entity';
import { User } from '../user/user.entity';
import { EditSensorDeviceDto } from '../../core/dto/sensorDevice/editSensorDevice.dto';
import { FilterDto } from '../../core/dto/filter.dto';

@ApiTags('Sensor Device')
@Controller('sensor-device')
export class SensorDeviceController {
  constructor(private readonly sensorDeviceService: SensorDeviceService) {}

  @UseGuards(JwtGuard)
  @Post('')
  @ApiBearerAuth('token')
  @ApiBody({
    type: CreateSensorDeviceDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Sensor created',
    type: SensorDevice,
  })
  @ApiResponse({
    status: 400,
    description: 'Sensor device already exist with this name',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  public async createSensor(
    @Body() newSensor: CreateSensorDeviceDto,
    @Request() request: any,
  ) {
    const user = request.user;
    return this.sensorDeviceService.create(newSensor, user);
  }

  @UseGuards(JwtGuard)
  @Put(':uuid')
  @ApiBearerAuth('token')
  @ApiBody({
    type: EditSensorDeviceDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Sensor device edit whit success',
  })
  @ApiResponse({
    status: 401,
    description: "Not log or user doesn't have permission",
  })
  @ApiResponse({
    status: 404,
    description: 'No sensor device found with this id',
  })
  public async editSensorDevice(
    @Request() request: { user: User },
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Body() editSensorDeviceValue: EditSensorDeviceDto,
  ): Promise<SensorDevice> {
    const user = request.user;
    return this.sensorDeviceService.editSensorDevice(
      uuid,
      editSensorDeviceValue,
      user,
    );
  }

  @Get('')
  @ApiQuery({
    name: 'user',
    required: false,
  })
  @ApiResponse({
    status: 200,
    description: 'Return the list of sensor devices',
    type: Array<SensorDevice>,
  })
  @ApiResponse({
    status: 404,
    description: 'Not sensor device found',
  })
  @ApiResponse({
    status: 400,
    description: 'Error with the request',
  })
  public async getAllUsersSensorDevice(@Query() filters: FilterDto) {
    return this.sensorDeviceService.getSensorList(filters);
  }

  @Get(':uuid')
  @ApiResponse({
    status: 200,
    description: 'Sensor device information',
    type: SensorDevice,
  })
  @ApiResponse({
    status: 404,
    description: 'No sensor device found',
  })
  @ApiResponse({
    status: 400,
    description: 'ID must be an UUID',
  })
  public async getSensorById(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.sensorDeviceService.getSensorById(uuid);
  }

  @UseGuards(JwtGuard)
  @Delete(':uuid')
  @ApiBearerAuth('token')
  @ApiParam({ type: String, name: 'uuid' })
  @ApiResponse({
    status: 404,
    description: 'No sensor device found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized or sensor device is not for the user',
  })
  public async deleteBridgeDevice(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Request() request: { user: User },
  ) {
    return this.sensorDeviceService.deleteSensorDevice(uuid, request.user);
  }
}
