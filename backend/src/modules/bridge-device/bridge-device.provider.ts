import { BRIDGEDEVICE_REPOSITORY } from '../../core/constants';
import { BridgeDevice } from './bridge-device.entity';

export const BridgeDeviceProvider = [
  {
    provide: BRIDGEDEVICE_REPOSITORY,
    useValue: BridgeDevice,
  },
];
