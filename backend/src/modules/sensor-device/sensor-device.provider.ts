import { SENSORDEVICE_REPOSITORY } from '../../core/constants';
import { SensorDevice } from './sensor-device.entity';

export const sensorDeviceProvider = [
  {
    provide: SENSORDEVICE_REPOSITORY,
    useValue: SensorDevice,
  },
];
