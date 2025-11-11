// Reexport the native module. On web, it will be resolved to RnBatteryModule.web.ts
// and on native platforms to RnBatteryModule.ts
export { default } from './RnBatteryModule';
export { default as RnBatteryModuleView } from './RnBatteryModuleView';
export * from  './RnBatteryModule.types';
