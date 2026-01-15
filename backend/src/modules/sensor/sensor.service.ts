import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Sensor } from './sensor.entity';
import { SENSOR_REPOSITORY } from '../../core/constants';
import { CreateSensorValueDto } from '../../core/dto/Sensor/createSensorValue.dto';
import { SensorDeviceService } from '../sensor-device/sensor-device.service';
import { SensorValueDto } from '../../core/dto/Sensor/sensorValue.dto';
import { SensorDevice } from '../sensor-device/sensor-device.entity';
import { SensorType } from './sensor-type.enum';
import { FindOptions } from 'sequelize';

@Injectable()
export class SensorService {
  constructor(
    @Inject(SENSOR_REPOSITORY)
    private readonly sensorRepository: typeof Sensor,
    private readonly sensorDeviceService: SensorDeviceService,
  ) {}

  public async saveData(
    sensorValue: CreateSensorValueDto,
    id: string,
  ): Promise<boolean> {
    const sensorDevice: SensorDevice = await this.getSensorDeviceById(id);
    for (const data of sensorValue.data) {
      await this.saveSensorValue(data, sensorDevice);
    }
    await this.sensorDeviceService.setBatteryLevel(
      sensorDevice,
      sensorValue.battery,
    );
    return true;
  }

  /**
   * Get data by type and sensor name
   * @param type type of sensor
   * @param id id of sensor device
   */
  public async getDataBy(type: SensorType, id: string) {
    const sensorDevice: SensorDevice = await this.getSensorDeviceById(id);
    const options: FindOptions<Sensor> = {
      where: {
        idSensorDevice: sensorDevice.id,
        type: type,
      },
      include: [SensorDevice],
    };

    return this.sensorRepository.findAll(options);
  }

  /**
   * Return the sensor device with name
   * @param id id of the sensor
   * @private
   */
  private async getSensorDeviceById(id: string): Promise<SensorDevice> {
    const sensorDevice: SensorDevice =
      await this.sensorDeviceService.getSensorById(id);

    if (!sensorDevice) {
      throw new NotFoundException(`No sensor device found with the id: ${id}`);
    } else {
      return sensorDevice;
    }
  }

  private saveSensorValue(value: SensorValueDto, sensorDevice: SensorDevice) {
    const sensor = {
      sensorDevice,
      idSensorDevice: sensorDevice.id,
      ...value,
    };
    return this.sensorRepository.create(sensor);
  }
}
