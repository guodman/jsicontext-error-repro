import { requireNativeView } from 'expo';
import * as React from 'react';

import { DemoViewProps } from './Demo.types';

const NativeView: React.ComponentType<DemoViewProps> =
  requireNativeView('Demo');

export default function DemoView(props: DemoViewProps) {
  return <NativeView {...props} />;
}
