import * as React from 'react';

import { RnBatteryModuleViewProps } from './RnBatteryModule.types';

export default function RnBatteryModuleView(props: RnBatteryModuleViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
