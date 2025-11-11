import { requireNativeView } from 'expo';
import * as React from 'react';

import { RnBatteryModuleViewProps } from './RnBatteryModule.types';

const NativeView: React.ComponentType<RnBatteryModuleViewProps> =
  requireNativeView('RnBatteryModule');

export default function RnBatteryModuleView(props: RnBatteryModuleViewProps) {
  return <NativeView {...props} />;
}
