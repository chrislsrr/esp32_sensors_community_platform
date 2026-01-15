import { Module } from '@nestjs/common';
import { SensorDeviceService } from './sensor-device.service';
import { SensorDeviceController } from './sensor-device.controller';
import { sensorDeviceProvider } from './sensor-device.provider';

@Module({
  providers: [SensorDeviceService, ...sensorDeviceProvider],
  controllers: [SensorDeviceController],
  exports: [SensorDeviceService],
})
export class SensorDeviceModule {}
