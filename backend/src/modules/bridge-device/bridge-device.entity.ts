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

@Table({ tableName: 'bridgeDevice' })
export class BridgeDevice extends Model<BridgeDevice> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  @ApiProperty({
    type: String,
    description: 'Uuid of bridge device',
  })
  id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  @ApiProperty({
    type: String,
    description: 'Functional name of bridge device',
  })
  functionalName: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  @ApiProperty({
    type: Number,
    description: 'Latitude of bridge device',
  })
  latitude: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  @ApiProperty({
    type: Number,
    description: 'Longitude of bridge device',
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
    description: 'Id of bridge device creator',
  })
  userId: string;
}
