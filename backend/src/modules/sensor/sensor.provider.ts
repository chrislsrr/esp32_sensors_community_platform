import { SENSOR_REPOSITORY } from '../../core/constants';
import { Sensor } from './sensor.entity';

export const sensorProvider = [
  {
    provide: SENSOR_REPOSITORY,
    useValue: Sensor,
  },
];
