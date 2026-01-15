import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { User } from '../user/user.entity';
import { ApiProperty } from '@nestjs/swagger';

@Table({ tableName: 'sensorDevice' })
export class SensorDevice extends Model<SensorDevice> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  @ApiProperty({
    type: String,
    description: 'ID of the sensor device',
  })
  id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  @ApiProperty({
    type: String,
    description: 'Functional name of the sensor device',
  })
  functionalName: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  @ApiProperty({
    type: Number,
    description: 'Latitude of the sensor device',
  })
  latitude: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  @ApiProperty({
    type: Number,
    description: 'Longitude of the sensor device',
  })
  longitude: number;

  @BelongsTo(() => User)
  createdBy: User;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  @ApiProperty({
    type: String,
    description: 'Uuid of the user who create the sensor device',
  })
  userId: string;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 100,
  })
  @ApiProperty({
    type: Number,
    description: 'Battery of the sensor device',
  })
  battery: number;
}
