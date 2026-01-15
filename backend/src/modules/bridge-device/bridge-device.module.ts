import { Module } from '@nestjs/common';
import { BridgeDeviceService } from './bridge-device.service';
import { BridgeDeviceController } from './bridge-device.controller';
import { BridgeDeviceProvider } from './bridge-device.provider';

@Module({
  providers: [BridgeDeviceService, ...BridgeDeviceProvider],
  controllers: [BridgeDeviceController],
})
export class BridgeDeviceModule {}
