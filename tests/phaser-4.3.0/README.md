# Phaser 4.3.0 regression checks

Run from the repository root with the installed development dependencies:

```powershell
node tests/phaser-4.3.0/run-browser.mjs
node tests/phaser-4.3.0/run-build.mjs
node node_modules/typescript/bin/tsc --noEmit --skipLibCheck false --lib ES2020,DOM --moduleResolution node --target ES2020 --module commonjs tests/phaser-4.3.0/types.ts
```

The browser runner uses Node's built-in WebSocket client (Node 22 or newer),
the existing webpack dependency, and a locally installed Chrome or Edge.
Set `CHROME_PATH` if the browser is installed elsewhere. No new test packages
are required. It starts an HTTP server bound to loopback and a separate hidden
headless browser profile, then removes its temporary bundle and profile.

The suite uses the project's installed Phaser, not the sibling Phaser source
checkout. It checks the runtime version and runs Canvas, legacy WebGL, and SDF
WebGL configurations. WebGL uses SwiftShader so the suite can run without a
physical GPU.

Coverage includes rendered join changes, dashed/transformed strokes,
hard-edge forwarding, Canvas state isolation, rich-text padding and spacing,
local FrameManager paste under nested Containers, YAML loading/retries/abort,
custom callback loaders, polygon filters, and both custom-mesh and Mesh2D
rendering. The TypeScript consumer checks numeric padding, inherited Shape
controls, and all four gradient setters with library checking enabled.

`shape-gradients.js` compares rex pixels against native Phaser gradient output
in Canvas and both WebGL modes. It covers the four setters, polygon and compound
geometry, procedural rebuilds, style transitions, normalized/transparent/hard
stops, reversed radii, degenerate gradients, dashed paths, origins and parent
transforms, geometry visibility, palette growth, and mixed draw order. See
[Shape gradient usage](shape-gradients.md) for the public behavior and examples.

The build check uses the repository's Rollup configuration to generate 21
affected plugin and template entries in memory. It verifies that Phaser stays
external and does not overwrite the checked-in `dist` bundles.

This is focused upgrade coverage. It is not a visual review of every plugin,
a performance benchmark, or a substitute for testing on target mobile GPUs.
