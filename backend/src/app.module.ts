import { Module } from '@nestjs/common';
import { DatabaseModule } from './core/database/database.module';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { TokenModule } from './core/token/token.module';
import { SensorDeviceModule } from './modules/sensor-device/sensor-device.module';
import { SensorModule } from './modules/sensor/sensor.module';
import { BridgeDeviceModule } from './modules/bridge-device/bridge-device.module';

@Module({
  imports: [
    DatabaseModule,
    UserModule,
    AuthModule,
    TokenModule,
    SensorDeviceModule,
    SensorModule,
    BridgeDeviceModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
