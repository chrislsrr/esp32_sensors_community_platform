import { Module } from '@nestjs/common';
import { SensorService } from './sensor.service';
import { SensorController } from './sensor.controller';
import { sensorProvider } from './sensor.provider';
import { SensorDeviceModule } from '../sensor-device/sensor-device.module';

@Module({
  imports: [SensorDeviceModule],
  providers: [SensorService, ...sensorProvider],
  controllers: [SensorController],
})
export class SensorModule {}
