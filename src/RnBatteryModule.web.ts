import { registerWebModule, NativeModule } from 'expo';

import { RnBatteryModuleEvents } from './RnBatteryModule.types';

class RnBatteryModule extends NativeModule<RnBatteryModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(RnBatteryModule, 'RnBatteryModule');
