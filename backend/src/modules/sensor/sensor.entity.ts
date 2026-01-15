import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { SensorDevice } from '../sensor-device/sensor-device.entity';
import { SensorType } from './sensor-type.enum';

@Table({ tableName: 'sensor' })
export class Sensor extends Model<Sensor> {
  @BelongsTo(() => SensorDevice)
  sensorDevice: SensorDevice;

  @ForeignKey(() => SensorDevice)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  idSensorDevice: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  type: SensorType;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  value: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  sensor_model: string;
}
