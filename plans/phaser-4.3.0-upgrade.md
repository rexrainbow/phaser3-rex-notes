# Phaser 4.3.0 upgrade plan

Date: 2026-12-11
Status: Required source changes and the Phaser 4.3.0 upgrade completed locally.
Focused browser, declaration, installation, and build checks passed. See the
implementation results below for scope and remaining coverage limits.

## Implementation results

Completed on 2026-12-11 after the user authorized implementation and tests.
The user also authorized fixing the development dependency conflict.

| Item | Outcome |
| --- | --- |
| S1 | Shared WebGL strokes now receive hardEdges and the numeric join limit. Polygon and compound Canvas renderers apply join settings inside the saved context. LineShape (`plugins/lineshape-plugin.js`) is also a consumer of this shared fix. |
| F1 | FrameManager paste explicitly captures with `transform: 'local'`. Pixel comparisons pass for nested transformed Containers, negative scales, flips, rotation, and oversized sources. |
| T1 | The concrete rich-text Text class applies padding during setStyle, including zero. Numeric padding is accepted by TextStyle.d.ts. Existing line/letter spacing handling is retained. |
| U1 | The copied GetRandom defaults length to the remaining suffix. A deterministic boundary case verifies that it cannot select past the end for a valid nonzero start. |
| M1 | Corrected the custom triangle handler's tint-mode field to the packed normalized-byte layout expected by MultiVert. Custom mesh Image only joins the Update List when it has a preUpdate function; animated subclasses still update. Native Mesh2D wrapper fixes are inherited. |
| L1 | YAMLFile now imports its missing GetFastValue/GetValue helpers. ParseYaml uses js-yaml's named load export, fixing the real browser bundle error with the installed js-yaml 5 dependency. YAML baseURL capture, network retries, and abort pass; AwaitFile terminal callback behavior passes without imposing XHR retries on custom tasks. |
| Declarations | Removed obsolete BitmapMask types and createBitmapMask from CanvasGameObjectBase.d.ts, which prevented the rich-text declaration consumer from compiling. The Canvas geometry-mask API now matches Phaser 4. |
| D1 | package.json pins Phaser to 4.3.0; package-lock.json and node_modules resolve 4.3.0. The actual browser runtime reports 4.3.0 in all three renderer configurations. The rex package release version remains 4.2.0. |
| Development environment | Changed ESLint from ^10.7.0 to ^9.39.5, matching eslint-plugin-import 2.32.0's supported peer range. Normal npm install succeeded and npm ci --dry-run succeeded without force or legacy-peer-deps. |
| G1 | Deferred as optional new-feature work. This migration does not add Shape gradient rendering to rex custom renderers. |

Validation performed from the repository root:

```powershell
npm install --ignore-scripts --no-audit --no-fund
npm ci --dry-run --ignore-scripts --no-audit --no-fund
npm ls --depth=0
node tests/phaser-4.3.0/run-browser.mjs
node tests/phaser-4.3.0/run-build.mjs
node node_modules/typescript/bin/tsc --noEmit --skipLibCheck false --lib ES2020,DOM --moduleResolution node --target ES2020 --module commonjs tests/phaser-4.3.0/types.ts
git diff --check
```

- Browser checks: 28 passing groups, zero failures, using headless Chrome and
  SwiftShader. Includes image comparisons and actual Phaser render/loader paths,
  not only mocks. Both custom and native Mesh2D tint paths and batch reuse pass.
- Build checks: 21 plugin/template ES-module outputs generated in memory with
  the existing Rollup configuration; every selected output externalizes Phaser.
- Focused TypeScript consumer: passes with skipLibCheck disabled.
- Dependency tree: npm ls reports no invalid root dependencies. The lockfile
  changes are the Phaser upgrade and the ESLint 9 dependency tree adjustment.
- Test sources and repeatable instructions are in `tests/phaser-4.3.0/`.
- Checked-in `dist` files were not regenerated; the delivery is source changes
  plus validation. No remote action was performed.

Coverage limits: no mobile-GPU certification, full-library benchmark, WebGL
context-loss stress test, external WebFont service test, or late-callback/polling
cancellation test was performed. Self-shadow visuals and every rexUI widget were
not exhaustively reviewed. Native physics/camera/input fixes remain inherited;
no local workaround restoring old engine behavior was added. These are coverage
limits, not claims that those areas are broken. Optional Shape gradients remain
a separate feature. The existing legacy ESLint configuration was not migrated;
this environment fix addresses dependency installation, not a new lint workflow.

## Goal and baseline

Upgrade this repository to Phaser 4.3.0 and adapt the rex plugins whose own
implementations depend on behavior changed in that release.

Observed baseline before implementation:

- `package.json`: `devDependencies.phaser` is `^4.2.1`.
- `package-lock.json`: the root requirement is `^4.2.1`, and the installed-package
  entry resolves Phaser 4.2.1 from the npm registry.
- `node_modules/phaser/package.json`: version is 4.2.1.
- The rex package's own version is 4.2.0. This is independent of the Phaser
  dependency version and does not need an automatic release-version bump.
- The sibling `../phaser` repository has both `v4.2.1` and `v4.3.0` tags.
  Compare those tags for the release delta; do not treat its working HEAD as
  necessarily identical to the published 4.3.0 package.

Primary evidence:

- [Phaser 4.3.0 changelog](../../phaser/changelog/v4/4.3/CHANGELOG-v4.3.0.md)
- [Repository instructions](../AGENTS.md)
- [Contribution rules](../CONTRIBUTING.md)

The sections below retain the original static assessment and implementation
design. The implementation results above supersede their prospective status.
Items marked CHECK were investigation targets rather than automatic instructions
to change code; their tested scope and limits are recorded above.

## How affected plugins are identified

1. Review Breaking Changes, Changes, Fixes, and Documentation and TypeScript.
2. Compare the relevant Phaser implementations between the two release tags.
3. Search rex code for calls, event consumers, subclasses, overrides, copied
   implementations, and locally declared types. Follow import aliases as well
   as literal Phaser method names.
4. Follow shared modules to public plugin entry points and template consumers.
   Fix shared sources once instead of patching generated bundles separately.
5. Classify findings as REQUIRED, RECOMMENDED, OPTIONAL, CHECK, or NO CHANGE.
   An upstream fix inherited automatically is not a reason to duplicate it.

## Work summary

| ID | Classification | Affected plugins or area | Planned work |
| --- | --- | --- | --- |
| S1 | REQUIRED for inherited 4.3 stroke controls | RoundRectangle, QuadShape, CustomShapes, CustomProgress, CircularProgress, LineProgress, RoundRectangleProgress, Checkbox, ToggleSwitch, Triangle, Line | Forward hard-edge and join settings through the rex stroke renderers. |
| F1 | REQUIRED compatibility fix | FrameManager; FrameManagerPool through its FrameManager instances | Make the local transform used by `paste()` explicit. |
| D1 | REQUIRED dependency upgrade | Repository package and lockfile | Install and lock exactly Phaser 4.3.0; verify the actual engine used by examples. |
| T1 | RECOMMENDED behavior and type parity | BBCodeText, TagText and their text consumers | Make `setStyle({ padding })` work, including zero, and allow numeric padding in declarations. |
| G1 | OPTIONAL new-feature parity | RoundRectangle and QuadShape first | Support the inherited 4.3 gradient setters in custom fill/stroke rendering. |
| U1 | RECOMMENDED copied-code fix | Shared GetRandom utility; Board/Monopoly and GetRandomWord consumers | Correct the omitted-length default for a nonzero start index. |
| M1 | CHECK before upgrade acceptance | Custom mesh renderer and Mesh2D wrappers | Verify batching, lighting, tint packing, and rendering paths; edit only confirmed mismatches. |
| L1 | CHECK before upgrade acceptance | AwaitLoader, WebFontLoader, YAMLLoader and AwaitFile consumers | Verify custom-task semantics versus the new XHR retry/abort behavior. |

## S1 - Forward Phaser 4.3 stroke settings

Changelog basis: Breaking Changes on SDF shapes and pointed joins; New Features
on miter limits, line joins, and hard edges.

Evidence:

- `plugins/gameobjects/shape/utils/render/StrokePathWebGL.js` calls
  `StrokePath.run` only through its `lighting` argument.
- Phaser 4.3 adds `hardEdges`, `miterLimit`, and `gradient` arguments after it.
  Its own Shape stroke renderer forwards these settings.
- Rex Shape subclasses inherit `setHardEdges`, `setMiterLimit`, and
  `setLineJoin`, but the shared rex stroke helper ignores their values.
- Rex Canvas stroke rendering does not explicitly apply the Shape's join
  settings either.

Affected entry points:

- `plugins/roundrectangle-plugin.js`, `plugins/quadshape-plugin.js`
- `plugins/customshapes-plugin.js`, `plugins/customprogress-plugin.js`
- `plugins/circularprogress-plugin.js`, `plugins/lineprogress-plugin.js`
- `plugins/roundrectangleprogress-plugin.js`
- `plugins/checkbox-plugin.js`, `plugins/toggleswitch-plugin.js`
- `plugins/triangle-plugin.js`, `plugins/line-plugin.js`

Primary edit locations:

- `plugins/gameobjects/shape/utils/render/StrokePathWebGL.js`
- `plugins/gameobjects/shape/utils/render/StrokePathCanvas.js`
- `plugins/gameobjects/shape/utils/polygonbase/render/CanvasRenderer.js`
- `plugins/gameobjects/shape/shapes/render/CanvasRenderer.js`
- Relevant shared Shape bases or geometry render calls if additional plumbing
  is needed to pass parent settings to their child geometries.

Implementation:

- Forward `gameObject.hardEdges` to `StrokePath.run`.
- Translate line joins consistently with Phaser: round -> 0, bevel -> 1,
  miter -> `Math.max(miterLimit, 1)`. Avoid importing an unexported Phaser
  source helper; use a small local adapter if necessary.
- Use the parent Shape's join settings for compound shapes while retaining
  per-geometry colors, widths, visibility, and rex dash segmentation.
- Apply `lineJoin` and `miterLimit` in Canvas within the renderer's saved
  context, so settings do not leak to subsequent objects.
- Retain Phaser's SDF default and its `render.sdfShapes: false` fallback.
  Do not globally disable SDF to conceal compatibility problems.
- Do not promise analytic SDF fills for rex round rectangles or circles:
  forwarding a stroked path does not replace rex tessellated fill geometry.

Acceptance cases: solid and dashed open/closed paths; widths below and above
2px; miter limits 1 and 10; all three join modes; hard edges in a filter mask;
WebGL with SDF on/off; Canvas; scaled/rotated parent Container. Defaults should
follow 4.3, while an explicit miter limit of 1 must affect WebGL SDF strokes.

## F1 - Preserve FrameManager paste coordinates

Changelog basis: Breaking Changes / Minor, `DynamicTexture.capture` now uses
the parent Container's world transform when `transform` is omitted.

Edit location: `plugins/texture/framemanager/methods/Paste.js`.

Evidence: the dynamic-texture branch calculates the frame-local position,
rotation, scale, origin, and fitting bounds itself, then calls
`texture.capture(gameObject, config)` without `transform`. In 4.3 an enclosing
Container is now applied in addition to those explicit values, potentially
moving or scaling the captured content outside its allocated frame.

Implementation: add `transform: 'local'` to this capture configuration to
preserve the existing local-paste contract. Keep the Canvas branch and frame
packing calculations intact.

Acceptance cases: paste the same object outside a Container and inside a
translated/rotated/scaled Container; nested Containers; negative scales and
flips; a source larger than the cell; multiple consecutive pastes. The frame
must retain the calculated bounds and local appearance, and the source
object's properties must be restored after rendering.

## T1 - Align rich-text padding behavior and declarations

Changelog basis: `Text.setStyle` now applies padding and spacing; TextStyle
padding types now also accept numbers.

Affected plugins: `plugins/bbcodetext-plugin.js`, `plugins/tagtext-plugin.js`.

Evidence:

- `plugins/gameobjects/textbase/TextBase.js#setStyle` only delegates to the
  local TextStyle implementation.
- Padding is stored on `plugins/gameobjects/tagtext/textbase/Text.js` and is
  applied from constructor styles, but is not applied by the style updater.
- `plugins/gameobjects/textbase/textstyle/TextStyle.d.ts` only accepts an
  object for `padding`, although the local `setPadding` accepts a number.
- `lineSpacing` and `letterSpacing` already occur in the local PropertyMap.
  Do not duplicate Phaser's fix for these without finding a remaining issue.
- `fill` is already declared locally and does not need to be added again.

Implementation:

- Apply padding when `style.padding !== undefined`, including zero, in the
  concrete rich-text class or an appropriately guarded shared method.
- Preserve constructor initialization order: TextStyle is constructed before
  padding, canvasText, and some rendering state are initialized.
- Extend the padding style type to `number | { ...existing fields... }`.
- Check repeated style updates, fixed dimensions, wrapping, inline images,
  and style updates that omit padding. Preserve the existing spacing handling.

This closes a behavior gap with native Text; existing rich-text rendering is
not proven to break merely by installing 4.3.

## G1 - Optional Shape gradient support

Changelog basis: Shape's new linear/radial fill and stroke gradient setters.

Evidence: `PolygnBase` inherits those setters, but rex fill/stroke helpers only
read solid colors. Its overriding solid-style setters also do not clear the
new gradient fields as Phaser's setters do.

First scope: RoundRectangle and QuadShape, through:

- `plugins/gameobjects/shape/utils/polygonbase/PolygnBase.js`
- `plugins/gameobjects/shape/utils/render/FillPathWebGL.js`
- `plugins/gameobjects/shape/utils/render/StrokePathWebGL.js`
- The corresponding Canvas fill/stroke/style helpers.

If included, implement gradient coordinates and stop alpha consistently in
both renderers, pass stroke gradient data to the new node argument, and clear
gradients when returning to a solid style. Validate zero-length gradients,
origins, transforms, and gradient-to-solid transitions.

Compound `BaseShapes` objects have per-geometry styling and dirty-driven
rebuilding. Global inherited gradient semantics need a separate design before
extending this to progress widgets or CustomShapes. Existing solid-color
compatibility must not depend on completing this optional feature.

## U1 - Synchronize the copied GetRandom default

Changelog basis: random-range fixes, and the 4.3 implementation of
`src/utils/array/GetRandom.js`.

Edit location: `plugins/utils/array/GetRandom.js`.

The local copy defaults `length` to `array.length`; 4.3 defaults it to
`array.length - startIndex`. A nonzero start with omitted length can therefore
select past the end locally. Keep length as a count, not an end index.

Known consumers are `plugins/board/board/empty/GetRandomEmptyTileXY.js`,
`plugins/board/monopoly/GetNextTile.js`, and `plugins/utils/string/GetRandomWord.js`.
Inspected calls omit the start index, so their normal behavior should remain
unchanged. Treat this as a copied-code correction, not a proven regression in
those plugins caused by the dependency upgrade.

## Checks that may not require source changes

| Area | Files or consumers | Required investigation and current assessment |
| --- | --- | --- |
| M1: custom mesh batching | `plugins/utils/renderer/BatchHandlerTriangles.js`; `plugins/gameobjects/mesh/mesh/image/render/WebGLRenderer.js`; Mesh and ShatterImage consumers | The handler extends BatchHandlerQuad, whose uniform setup and entry pooling changed. Those inherited fixes should arrive automatically. Verify custom vertex layout, mixed batches, lighting/self-shadow, and context restore before deciding to edit it. |
| M1: secondary tint | Custom mesh handler and `plugins/gameobjects/mesh/mesh2dwrapper/` | Compare the custom tint-mode packing with the shader's packed secondary-tint format. Native BatchHandlerTri's tint2 fix does not automatically fix a separate rex writer. Distinguish a pre-existing mismatch from a 4.3 regression, and do not add a new mesh tint API without a separate need. |
| M1: Mesh2D wrappers | QuadImage, PerspectiveImage and other consumers of `mesh2dwrapper/image/Image.js` | These inherit Mesh2D rather than the custom triangle handler. Verify shared-edge UVs, flip handling, tint2, roundPixels, and animation behavior through their actual renderers. |
| L1: callback-based loaders | `plugins/loader/awaitloader/AwaitFile.js`; `plugins/loader/webfontloader/WebFont.js`; AwaitFile subclasses | Their load/error overrides intentionally finish custom tasks without the base XHR flow. Do not blindly call `super.onError` or impose XHR retries/AbortSignal semantics. Check terminal errors, loader shutdown, and late callbacks. |
| L1: XHR loader | `plugins/loader/yamlloader/YAMLFile.js` | It inherits base loading, retry, abort, and captured baseURL behavior. Verify pack sections, baseURL timing, per-file settings, and loaderror arguments; no custom URL/retry rewrite is currently justified. |
| Render texture helpers | `plugins/utils/rendertexture/Snapshot.js`; NinePatch and mesh RenderTexture consumers | Check the Canvas draw/erase offset change, snapshots larger than the game canvas, capture transforms, and replacement of saved texture keys. Snapshot's inspected draw call supplies no explicit offset, so do not subtract positions indiscriminately. |
| Shape rendering steps | Shared Shape renderers and inherited cleanAlpha/filter support | Check fading filled-and-stroked objects with filters and stencils. Inheriting a new component is not proof that a custom render path executes it correctly. |
| Creators | Plugin Creator methods using Phaser BuildGameObject | Check changes to default blend modes and config handling. Inherited BuildGameObject fixes need no local clone. Review local GetAdvancedValue use only where arrays or callbacks must be preserved. |
| Input and physics | Drag consumers, hit-area/drop-zone helpers, camera-follow behaviors, particles and physics consumers | Check changed contracts where those values are actually used. Do not restore old physics thresholds, camera lerp speed, or emitter callback lists globally. |
| TypeScript | Declarations that extend changed Phaser classes or reference changed types | Check override signatures and nullable returns against installed 4.3 declarations, with skipLibCheck disabled in a focused consumer. Add local declarations only where inheritance does not supply the API. |

## Findings that do not currently justify edits

- `plugins/input/drag/Drag.js#onDragEnd` receives dragX/dragY but does not use
  them, so their new coordinate meaning does not require changing this handler.
- `plugins/behaviors/pathfollower/PathFollower.js` is driven by its own `t`
  property and does not use native PathFollower.startFollow or its path tween.
  Do not transplant the native path-tween fixes just because the names match.
- Rex TextStyle's `setFont` does not contain Phaser's old three-token split.
  Font strings follow a different implementation; no direct parser transplant
  is justified by that changelog entry alone.
- `plugins/utils/system/IsGameObject.js` explicitly accepts Layer as well as
  GameObject. Layer now extending GameObject makes the second check redundant,
  but it remains correct and needs no compatibility edit.
- The targeted source scan found no direct calls to VisibilityHandler,
  WebGLRenderer.hasExtension, or TweenChain.remove. Continue checking indirect
  wrappers if encountered; do not invent migrations without a call site.
- `CheckPhaserVersion.js` currently has a minimum minor version of 2. Raising
  an installed dependency to 4.3 does not by itself require rejecting 4.2 at
  runtime. Revisit only if the final plugin implementation requires 4.3-only
  APIs without a fallback.

## D1 - Upgrade the actual Phaser dependency to 4.3.0

This step is mandatory. Completing plugin edits without changing the engine
dependency does not complete the upgrade.

Planned local operation, from the repository root:

```powershell
npm install --save-dev --save-exact phaser@4.3.0 --ignore-scripts
```

Use an exact version for this migration so the accepted engine is 4.3.0,
rather than a later release selected by a range. `--ignore-scripts` avoids
running package lifecycle scripts during installation. This command is a
future implementation step and has not been run while writing this plan.

Expected results:

- `package.json`: `devDependencies.phaser` becomes `4.3.0`.
- `package-lock.json`: root Phaser requirement becomes `4.3.0`; the Phaser
  package entry resolves version 4.3.0 with npm-generated URL and integrity.
- `node_modules/phaser/package.json`: version becomes 4.3.0.
- Any legitimate changed transitive entries are reviewed. Avoid unrelated
  dependency updates, lockfile deletion, or hand-written integrity hashes.
- Preserve the root rex package version unless a separate release is planned.

Verification must cover package.json, package-lock.json, the installed package,
`npm ls phaser --depth=0`, and `Phaser.VERSION` in a loaded example. Inspect
resolver aliases or links if the browser reports a different engine. The
Rollup configuration externalizes `phaser`, so producing a plugin bundle
alone does not prove which Phaser version its consumer will load.

If installation cannot resolve the target version, record the failure and
leave the item incomplete; do not label edited version strings as a successful
engine upgrade.

## Implementation sequence and validation

1. Record the working-tree state and review any new local changes before editing.
2. Finish the targeted CHECK investigations and record their outcomes here.
3. Apply S1 and F1 in shared sources. Include T1 and U1 as separately reviewable
   parity fixes. Keep G1 optional and separate from required compatibility work.
4. Execute D1 so all subsequent integration checks actually use Phaser 4.3.0.
5. Validate the required cases below, then rebuild affected distributions and
   template consumers if generated artifacts are part of the intended delivery.
6. Review the final diff, update every item with its outcome, and report any
   remaining compatibility limits. Work remains local; do not commit, publish,
   push, or open a PR under this repository's instructions.

Runtime checks and builds below were originally proposed work. The user's
subsequent implementation request explicitly authorized tests under `tests`;
the completed commands and outcomes are recorded above.

| Check | Coverage | Passing condition |
| --- | --- | --- |
| Engine identity | Manifest, lockfile, installed package, example runtime | Every check identifies Phaser 4.3.0. |
| Shared Shape compatibility | Representative polygon and compound shapes; WebGL SDF on/off and Canvas | S1 settings take effect; solid/dashed geometry and transforms remain correct. |
| FrameManager paste | F1 cases above; DynamicTexture and Canvas texture modes | Local content fits its cell regardless of the source parent Container. |
| Text parity | BBCodeText and TagText, padding number/object/zero, spacing, wrapping | Requested styles apply and omitted fields retain their values. |
| Mesh rendering | Custom mesh and Mesh2D wrapper examples, multiple textures, lighting and context restoration | No shader/batch errors, incorrect tints, or UV regressions. |
| Loader lifecycle | XHR failure/retry/abort and custom-task success/failure/shutdown | Correct completion/error paths; no duplicate terminal completion or stalled preload. |
| Snapshot and widget integration | Render textures larger than the canvas; representative rexUI consumers | Correct bounds, offsets, key ownership, masks, and redraw behavior. |
| Focused type consumer | Modified style APIs and affected declarations against 4.3 | Type checking succeeds without hiding library declaration errors. |
| Distribution build | Affected entries from plugin-list.js and their shared template consumers | Outputs reflect shared source changes and continue to externalize Phaser. |

Start with existing examples in `examples/bbcodetext`, `examples/tagtext`, and
the relevant Shape, FrameManager, mesh, and loader example directories. Use
focused scenarios for changed contracts rather than adding tests that merely
repeat implementation details. Run the documented package build only when
needed for the intended generated deliverables, after checking its scope.

Required completion checklist:

- [x] S1 implemented and checked for polygon and compound shapes.
- [x] F1 implemented and checked with parent Container transforms.
- [x] T1/U1 applied.
- [x] Targeted M1/L1 checks completed; fixes and remaining coverage limits recorded above.
- [x] G1 explicitly deferred as optional.
- [x] D1 completed: manifest, lockfile, installation, and runtime use Phaser 4.3.0.
- [x] Relevant focused validation completed.
- [x] Distribution generation checked in memory; checked-in bundles excluded from this delivery.
- [x] Final diff reviewed, including the user-authorized development dependency fix.
