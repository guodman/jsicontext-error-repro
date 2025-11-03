import { NativeModule, requireNativeModule } from 'expo';

import { DemoModuleEvents } from './Demo.types';

declare class DemoModule extends NativeModule<DemoModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<DemoModule>('Demo');
