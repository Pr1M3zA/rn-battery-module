import { NativeModule, requireNativeModule } from 'expo';

import { RnBatteryModuleEvents } from './RnBatteryModule.types';

declare class RnBatteryModule extends NativeModule<RnBatteryModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<RnBatteryModule>('RnBatteryModule');
