import { registerWebModule, NativeModule } from 'expo';

import { DemoModuleEvents } from './Demo.types';

class DemoModule extends NativeModule<DemoModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(DemoModule, 'DemoModule');
