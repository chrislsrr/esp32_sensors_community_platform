import { DEVELOPMENT, PRODUCTION, SEQUELIZE } from '../constants';
import { databaseConfig } from './database.config';
import { Sequelize } from 'sequelize-typescript';
import { User } from '../../modules/user/user.entity';
import { SensorDevice } from '../../modules/sensor-device/sensor-device.entity';
import { Sensor } from '../../modules/sensor/sensor.entity';
import { BridgeDevice } from '../../modules/bridge-device/bridge-device.entity';

export const databaseProvider = [
  {
    provide: SEQUELIZE,
    useFactory: async () => {
      let config;
      switch (process.env.NODE_ENV) {
        case DEVELOPMENT:
          config = databaseConfig.development;
          break;
        case PRODUCTION:
          config = databaseConfig.production;
          break;
        default:
          config = databaseConfig.development;
          break;
      }
      const sequelize = new Sequelize(config);
      sequelize.addModels([User, SensorDevice, Sensor, BridgeDevice]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
