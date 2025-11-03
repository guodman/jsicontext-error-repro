// Reexport the native module. On web, it will be resolved to DemoModule.web.ts
// and on native platforms to DemoModule.ts
export { default } from './DemoModule';
export { default as DemoView } from './DemoView';
export * from  './Demo.types';
