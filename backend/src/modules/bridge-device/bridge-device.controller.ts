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
import { BridgeDeviceService } from './bridge-device.service';
import { CreateBridgeDeviceDto } from '../../core/dto/bridgeDevice/createBridgeDevice.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '../../core/guards/jwt.guard';
import { EditBridgeDeviceDto } from '../../core/dto/bridgeDevice/editBridgeDevice.dto';
import { User } from '../user/user.entity';
import { BridgeDevice } from './bridge-device.entity';
import { FilterDto } from '../../core/dto/filter.dto';

@ApiTags('Bridge device')
@Controller('bridge-device')
export class BridgeDeviceController {
  constructor(private readonly bridgeDeviceService: BridgeDeviceService) {}

  @UseGuards(JwtGuard)
  @Post('')
  @ApiBearerAuth('token')
  @ApiBody({
    type: CreateBridgeDeviceDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Bridge device created',
  })
  @ApiResponse({
    status: 400,
    description: 'Bridge with this name already exist',
  })
  public async createBridgeDevice(
    @Body() body: CreateBridgeDeviceDto,
    @Request() request: any,
  ) {
    const user = request.user;
    return this.bridgeDeviceService.createBridgeDevice(body, user);
  }

  @UseGuards(JwtGuard)
  @Put(':uuid')
  @ApiBearerAuth('token')
  @ApiBody({
    type: EditBridgeDeviceDto,
  })
  @ApiResponse({
    status: 401,
    description: 'User not log or User not associated to this bridge device',
  })
  @ApiResponse({
    status: 404,
    description: 'Bridge device not found with this id',
  })
  public async editBridgeDevice(
    @Body() bridgeDeviceValue: EditBridgeDeviceDto,
    @Request() request: { user: User },
    @Param('uuid') uuid: string,
  ): Promise<BridgeDevice> {
    const user = request.user;
    return this.bridgeDeviceService.editBridgeDevice(
      bridgeDeviceValue,
      uuid,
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
    description: 'List of bridge device',
    type: Array<BridgeDevice>,
  })
  @ApiResponse({
    status: 404,
    description: 'No Bridge device found',
  })
  @ApiResponse({
    status: 400,
    description: 'Error with the request',
  })
  public async getAllBridgeDevice(@Query() filters: FilterDto) {
    return this.bridgeDeviceService.getBridgeDeviceWithFilter(filters);
  }

  @Get(':uuid')
  @ApiResponse({
    status: 200,
    description: 'Return the bridge device',
    type: BridgeDevice,
  })
  @ApiResponse({
    status: 404,
    description: 'No bridge device found',
  })
  @ApiResponse({
    status: 400,
    description: 'UUID must be a valid uuid',
  })
  public async getBridgeDeviceById(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.bridgeDeviceService.getBridgeDeviceByUuid(uuid);
  }

  @UseGuards(JwtGuard)
  @Delete(':uuid')
  @ApiBearerAuth('token')
  @ApiParam({ type: String, name: 'uuid' })
  @ApiResponse({
    status: 404,
    description: 'No bridge device found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized or bridge device is not for the user',
  })
  public async deleteBridgeDevice(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Request() request: { user: User },
  ) {
    return this.bridgeDeviceService.deleteBridgeDevice(uuid, request.user);
  }
}
