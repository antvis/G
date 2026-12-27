---
'@antv/g': patch
'@antv/g-lite': patch
'@antv/g-canvas': patch
'@antv/g-canvaskit': patch
'@antv/g-svg': patch
'@antv/g-webgl': patch
'@antv/g-webgpu': patch
'@antv/g-mobile-canvas': patch
'@antv/g-mobile-svg': patch
'@antv/g-mobile-webgl': patch
'@antv/g-plugin-3d': patch
'@antv/g-plugin-a11y': patch
'@antv/g-plugin-annotation': patch
'@antv/g-plugin-box2d': patch
'@antv/g-plugin-control': patch
'@antv/g-plugin-css-select': patch
'@antv/g-plugin-device-renderer': patch
'@antv/g-plugin-dragndrop': patch
'@antv/g-plugin-gesture': patch
'@antv/g-plugin-matterjs': patch
'@antv/g-plugin-physx': patch
'@antv/g-plugin-rough-canvas-renderer': patch
'@antv/g-plugin-rough-svg-renderer': patch
'@antv/g-plugin-yoga': patch
'@antv/g-plugin-zdog-canvas-renderer': patch
'@antv/g-plugin-zdog-svg-renderer': patch
'@antv/react-g': patch
---

perf: faster rendering in ES5 builds, especially for native ES2015 subclasses of G elements: call parent constructors directly instead of through Reflect.construct (Babel superIsCallableConstructor)
