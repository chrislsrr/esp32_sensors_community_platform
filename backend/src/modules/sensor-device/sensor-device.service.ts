import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { SENSORDEVICE_REPOSITORY } from '../../core/constants';
import { SensorDevice } from './sensor-device.entity';
import { CreateSensorDeviceDto } from '../../core/dto/sensorDevice/createSensorDevice.dto';
import { User } from '../user/user.entity';
import { EditSensorDeviceDto } from '../../core/dto/sensorDevice/editSensorDevice.dto';
import { FilterDto } from '../../core/dto/filter.dto';
import { FindOptions, WhereOptions } from 'sequelize';

@Injectable()
export class SensorDeviceService {
  constructor(
    @Inject(SENSORDEVICE_REPOSITORY)
    private readonly sensorDeviceRepo: typeof SensorDevice,
  ) {}

  public async create(sensor: CreateSensorDeviceDto, user: User) {
    const sensorBuf = await this.sensorDeviceRepo.findOne({
      where: { functionalName: sensor.functionalName },
    });
    if (sensorBuf) {
      throw new BadRequestException(
        `Sensor with name ${sensor.functionalName} already exist`,
      );
    }
    const newSensor = { userId: user.id, ...sensor };
    return this.sensorDeviceRepo.create(newSensor, {
      include: [User],
    });
  }

  /**
   * Edit sensor device data
   * @param uuid id of the sensor device
   * @param editSensorDeviceValue new value
   * @param user for check if the user have permissions of edit
   */
  public async editSensorDevice(
    uuid: string,
    editSensorDeviceValue: EditSensorDeviceDto,
    user: User,
  ): Promise<SensorDevice> {
    const sensorDevice = await this.sensorDeviceRepo.findOne({
      where: { id: uuid },
    });
    if (!sensorDevice) {
      throw new NotFoundException(
        `No sensor device found with the id: ${uuid}`,
      );
    } else {
      if (sensorDevice.userId !== user.id) {
        throw new UnauthorizedException(
          "User don't have the right to edit this sensor device",
        );
      }
      if (editSensorDeviceValue.functionalName) {
        const sensorBuf = await this.sensorDeviceRepo.findOne({
          where: { functionalName: editSensorDeviceValue.functionalName },
        });
        if (sensorBuf && sensorDevice.id !== sensorBuf.id) {
          throw new BadRequestException(
            `Sensor already exist with name "${editSensorDeviceValue.functionalName}"`,
          );
        }
      }
      sensorDevice.functionalName =
        editSensorDeviceValue.functionalName ?? sensorDevice.functionalName;
      sensorDevice.latitude =
        editSensorDeviceValue.latitude ?? sensorDevice.latitude;
      sensorDevice.longitude =
        editSensorDeviceValue.longitude ?? sensorDevice.longitude;

      return sensorDevice.save();
    }
  }

  /**
   * Return sensor by uuid
   * @param id id for the sensor
   */
  public async getSensorById(id: string) {
    const sensorDevice = await this.sensorDeviceRepo.findOne({
      where: { id: id },
    });
    if (!sensorDevice) {
      throw new NotFoundException(`No sensor device found with id: ${id}`);
    }
    return sensorDevice;
  }

  /**
   * Set the battery level in the database
   * @param device device to update
   * @param battery battery level
   */
  public async setBatteryLevel(device: SensorDevice, battery: number) {
    device.battery = battery;
    return device.save();
  }

  /**
   * Return list of all Sensor device filtered
   * @param filters filters to apply on the search
   */
  public async getSensorList(filters: FilterDto) {
    let request: FindOptions<SensorDevice> | null = null;
    if (filters.user) {
      request = this.queryBuilder(filters);
    }
    try {
      const sensorDevice = this.sensorDeviceRepo.findAll(request);
      if ((await sensorDevice).length === 0) {
        throw new NotFoundException('No sensor device found');
      }
      return sensorDevice;
    } catch (e) {
      if (e.status && e.status === 404) {
        throw new NotFoundException(e.message);
      }
      throw new BadRequestException(e.message);
    }
  }

  /**
   * Deletes a sensor device by its UUID.
   *
   * This method removes a sensor device from the database based on its UUID. It also checks that
   * the user has permission to delete the sensor device.
   *
   * @param {string} uuid - The UUID of the sensor device to be deleted.
   * @param {User} user - The user requesting the deletion.
   * @throws {NotFoundException} If no sensor device is found with the given UUID.
   * @throws {UnauthorizedException} If the user does not have permission to delete the sensor device.
   * @returns {Promise<void>} - A promise that resolves when the sensor device is successfully deleted.
   */
  public async deleteSensorDevice(uuid: string, user: User): Promise<void> {
    const sensorDevice = await this.sensorDeviceRepo.findOne({
      where: { id: uuid },
    });

    if (!sensorDevice) {
      throw new NotFoundException('No sensor device found with this UUID.');
    }

    if (sensorDevice.userId !== user.id) {
      throw new UnauthorizedException(
        'User does not have permission to delete this sensor device.',
      );
    }

    await sensorDevice.destroy();
  }

  /**
   * Build find option for the filtered request
   * @param filters all the filters
   * @private
   */
  private queryBuilder(filters: FilterDto) {
    const request: FindOptions<SensorDevice> = { where: null };
    const searchFilter: WhereOptions<SensorDevice> = { userId: null };

    if (filters.user) {
      searchFilter.userId = filters.user;
    }

    request.where = searchFilter;
    return request;
  }
}
