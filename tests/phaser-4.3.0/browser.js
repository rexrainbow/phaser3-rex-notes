import Phaser from 'phaser';
import RoundRectangle from '../../plugins/gameobjects/shape/roundrectangle/RoundRectangle.js';
import QuadShape from '../../plugins/gameobjects/shape/quad/Quad.js';
import CustomShapes from '../../plugins/gameobjects/shape/customshapes/CustomShapes.js';
import BBCodeText from '../../plugins/gameobjects/tagtext/bbcodetext/BBCodeText.js';
import TagText from '../../plugins/gameobjects/tagtext/tagtext/TagText.js';
import FrameManager from '../../plugins/texture/framemanager/FrameManager.js';
import MeshImage from '../../plugins/gameobjects/mesh/mesh/image/Image.js';
import MeshSprite from '../../plugins/gameobjects/mesh/mesh/sprite/Sprite.js';
import QuadImage from '../../plugins/gameobjects/mesh/quad/image/Image.js';
import AwaitFile from '../../plugins/loader/awaitloader/AwaitFile.js';
import YAMLFile from '../../plugins/loader/yamlloader/YAMLFile.js';
import GetRandom from '../../plugins/utils/array/GetRandom.js';
import RunShapeGradientTests from './shape-gradients.js';

const report = { version: Phaser.VERSION, expected: 28, passed: [], failures: [] };
const check = (condition, message) => {
    if (!condition) { throw new Error(message); }
};
window.addEventListener('error', event => report.failures.push(event.error?.stack || event.message));
const test = async (name, callback) => {
    try {
        await callback();
        report.passed.push(name);
    } catch (error) {
        report.failures.push(`${name}: ${error.stack}`);
    }
};
const frame = game => new Promise(resolve => game.events.once(Phaser.Core.Events.POST_RENDER, resolve));
const capture = canvas => {
    const copy = document.createElement('canvas');
    copy.width = canvas.width;
    copy.height = canvas.height;
    const context = copy.getContext('2d');
    context.drawImage(canvas, 0, 0);
    return context.getImageData(0, 0, copy.width, copy.height).data;
};
const different = (a, b) => a.some((value, index) => Math.abs(value - b[index]) > 8);
const pixel = (data, x, y) => Array.from(data.slice((y * 320 + x) * 4, (y * 320 + x) * 4 + 4));

async function runScene(scene, label) {
    const game = scene.game;
    report.expected += await RunShapeGradientTests(scene, label, { test, check, frame, capture, pixel });
    const webgl = game.renderer.type === Phaser.WEBGL;
    const add = object => scene.add.existing(object);
    const shape = add(new RoundRectangle(scene, 90, 90, 100, 100, 0)).setStrokeStyle(12, 0xffffff);
    const compound = add(new CustomShapes(scene, {
        x: 220, y: 90, width: 100, height: 100,
        create: { lines: 'path' },
        update() {
            this.getShape('path').startAt(10, 90).lineTo(50, 0).lineTo(90, 90).end().lineStyle(12, 0xffffff);
        }
    }));
    await test(`${label}: stroke joins and parent geometry`, async () => {
        shape.setLineJoin('miter').setMiterLimit(10);
        compound.setLineJoin('miter').setMiterLimit(10);
        await frame(game);
        const pointed = capture(game.canvas);
        shape.setLineJoin('bevel');
        compound.setLineJoin('bevel');
        await frame(game);
        const beveled = capture(game.canvas);
        if (!webgl || game.renderer.config.sdfShapes) {
            check(different(pointed, beveled), 'Join setting must change rendered pixels');
        }
        shape.setLineJoin('round');
        compound.setLineJoin('round');
        await frame(game);
        const rounded = capture(game.canvas);
        if (!webgl || game.renderer.config.sdfShapes) {
            check(different(beveled, rounded), 'Round joins must differ from bevel joins');
        }
        shape.setLineJoin('miter').setMiterLimit(1);
        compound.setLineJoin('miter').setMiterLimit(1);
        await frame(game);
        check(!different(beveled, capture(game.canvas)), 'Miter limit 1 must match bevel');
    });
    await test(`${label}: dashed, thin and transformed strokes`, async () => {
        shape.setDashPattern([12, 8]).setStrokeStyle(1, 0xffffff).setHardEdges(true);
        compound.getShape('path').setDashPattern([9, 6]);
        const parent = scene.add.container(15, 10).setRotation(0.1).setScale(0.9);
        parent.add([shape, compound]);
        await frame(game);
        check(capture(game.canvas).some((value, i) => i % 4 === 0 && value > 100), 'Dashed strokes remain visible');
        if (webgl) {
            const node = shape.defaultRenderNodes.StrokePath;
            const original = node.run;
            const calls = [];
            node.run = function (...args) { calls.push(args); return original.apply(this, args); };
            try {
                shape.setLineJoin('round');
                compound.setLineJoin('bevel').setHardEdges(true);
                await frame(game);
                check(calls.some(args => args[12] === true && args[13] === 0), 'Polygon hard edges and round join forwarded');
                check(calls.some(args => args[12] === true && args[13] === 1), 'Compound hard edges and bevel forwarded');
            } finally {
                node.run = original;
            }
        }
        parent.destroy();
    });
    if (!webgl) {
        await test(`${label}: Canvas stroke state isolation`, async () => {
            const context = game.renderer.currentContext;
            context.lineJoin = 'round';
            context.miterLimit = 4;
            const isolated = add(new RoundRectangle(scene, 50, 50, 30, 30, 0)).setStrokeStyle(3, 0xffffff);
            isolated.setLineJoin('bevel').setMiterLimit(1);
            await frame(game);
            check(context.lineJoin === 'round' && context.miterLimit === 4, 'Stroke settings leaked outside saved context');
            isolated.destroy();
        });
    }
    for (const TextClass of [BBCodeText, TagText]) {
        await test(`${label}: ${TextClass.name} style padding and spacing`, async () => {
            const text = add(new TextClass(scene, 0, 0, 'alpha beta gamma', { fontSize: 20 }));
            const width = text.width;
            text.setStyle({ padding: 8 });
            check(text.padding.left === 8 && text.padding.bottom === 8, 'Numeric padding not applied');
            check(text.width === width + 16, 'Padding must resize text');
            text.setStyle({ padding: { left: 2, right: 4, top: 3, bottom: 5 }, lineSpacing: 7, letterSpacing: 2 });
            check(text.padding.right === 4 && text.lineSpacing === 7 && text.letterSpacing === 2, 'Combined style not applied');
            text.setStyle({ fontSize: 22 });
            check(text.padding.left === 2, 'Omitted padding was reset');
            text.setStyle({ padding: 0, fixedWidth: 60, wrap: { mode: 'word', width: 0 } });
            check(text.padding.left === 0 && text.padding.bottom === 0 && text.width === 60, 'Zero padding/fixed width failed');
            text.destroy();
        });
    }
    await test(`${label}: FrameManager local paste under nested Containers`, async () => {
        const canvas = document.createElement('canvas');
        canvas.width = 24;
        canvas.height = 16;
        canvas.getContext('2d').fillStyle = '#ff6000';
        canvas.getContext('2d').fillRect(0, 0, 24, 16);
        scene.textures.addCanvas('source', canvas);
        const source = scene.make.image({ key: 'source', add: false }).setOrigin(0.3, 0.7);
        const outer = scene.add.container(700, 500).setRotation(0.6).setScale(3);
        const inner = scene.add.container(-100, 50).setRotation(-0.2).setScale(0.5);
        outer.add(inner);
        const manager = new FrameManager(scene, 'atlas', 128, 64, 64, 64, undefined, true);
        const compare = async () => {
            manager.paste('plain', source);
            const before = [source.x, source.y, source.scaleX, source.scaleY, source.rotation];
            inner.add(source);
            manager.paste('nested', source);
            check(before.every((value, i) => value === [source.x, source.y, source.scaleX, source.scaleY, source.rotation][i]), 'Capture did not restore source');
            scene.add.image(0, 0, 'atlas', 'plain').setOrigin(0);
            scene.add.image(64, 0, 'atlas', 'nested').setOrigin(0);
            await frame(game);
            const data = capture(game.canvas);
            let visible = 0;
            for (let y = 0; y < 60; y++) {
                for (let x = 0; x < 60; x++) {
                    const a = pixel(data, x, y);
                    const b = pixel(data, x + 64, y);
                    check(a.every((value, i) => Math.abs(value - b[i]) <= 2), 'Parent transform changed pasted pixels');
                    if (a[0] > 200) { visible++; }
                }
            }
            check(visible > 50, 'Paste produced no visible content');
            scene.children.getChildren().filter(object => object.texture?.key === 'atlas').forEach(object => object.destroy());
            inner.remove(source);
            manager.remove('plain').remove('nested');
        };
        await compare();
        source.setRotation(0.4).setScale(-4, 3).setFlipX(true);
        await compare();
        outer.destroy();
        source.destroy();
        manager.destroy();
    });
    await test(`${label}: YAML baseURL, retry and abort`, async () => {
        const load = () => new Promise(resolve => {
            scene.load.once('complete', resolve);
            scene.load.start();
        });
        scene.load.setBaseURL('/base/');
        scene.load.addFile(new YAMLFile(scene.load, { key: 'base', url: 'fixture.yml' }));
        scene.load.setBaseURL('/wrong/');
        await load();
        check(scene.cache.json.get('base')?.answer === 43, 'File did not retain enqueue-time baseURL');
        scene.load.setBaseURL('');
        let retries = 0;
        const retry = () => retries++;
        scene.load.on('loadretry', retry);
        const retryFile = new YAMLFile(scene.load, `retry-${label}`, '/retry.yml', { maxRetries: 2 });
        scene.load.addFile(retryFile);
        await load();
        scene.load.off('loadretry', retry);
        check(scene.cache.json.get(`retry-${label}`)?.answer === 43,
            `Retry did not complete: ${JSON.stringify({ retries, src: retryFile.src, data: retryFile.data, state: retryFile.state })}`);
        if (label === 'Canvas') { check(retries === 2, 'Expected two retry notifications'); }
        const controller = new AbortController();
        let errors = 0;
        const onError = () => errors++;
        scene.load.on('loaderror', onError);
        scene.load.addFile(new YAMLFile(scene.load, 'abort', '/abort.yml', { signal: controller.signal }));
        const done = load();
        controller.abort();
        await done;
        scene.load.off('loaderror', onError);
        check(errors === 1, 'Aborted XHR must fail exactly once');
    });
    await test(`${label}: AwaitFile terminal callbacks`, async () => {
        let errors = 0;
        const onError = () => errors++;
        scene.load.on('loaderror', onError);
        scene.load.addFile(new AwaitFile(scene.load, { key: 'success', config: {
            callback(success, failure) { success(); failure(); success(); }
        } }));
        scene.load.addFile(new AwaitFile(scene.load, { key: 'failure', config: {
            callback(success, failure) { failure(); success(); }
        } }));
        await new Promise(resolve => { scene.load.once('complete', resolve); scene.load.start(); });
        scene.load.off('loaderror', onError);
        check(errors === 1, 'Custom callback loader completed more than once');
    });
    await test(`${label}: polygon fill and inherited clean alpha`, async () => {
        const polygon = add(new QuadShape(scene, { x: 50, y: 70, width: 50, height: 50, color: 0x00ff00 }));
        if (webgl) { polygon.setCleanAlpha().setAlpha(0.5); }
        await frame(game);
        check(pixel(capture(game.canvas), 50, 70)[1] > 80, 'Filled polygon disappeared');
        polygon.destroy();
    });
    if (webgl) {
        await test(`${label}: custom mesh and Mesh2D tint`, async () => {
            const custom = add(new MeshImage(scene, 50, 150, '__WHITE')).addGridFaces(1, 1).setScale(30);
            const quad = add(new QuadImage(scene, 150, 150, '__WHITE')).setScale(30);
            const sprite = new MeshSprite(scene, 250, 150, '__WHITE');
            let updates = 0;
            const preUpdate = sprite.preUpdate;
            sprite.preUpdate = function (time, delta) { updates++; preUpdate.call(this, time, delta); };
            add(sprite).addGridFaces(1, 1).setScale(30);
            custom.setTint(0xff0000).setTintMode(Phaser.TintModes.FILL);
            quad.setTint(0xff0000).setTintMode(Phaser.TintModes.FILL);
            await frame(game);
            const data = capture(game.canvas);
            const a = pixel(data, 50, 150);
            const b = pixel(data, 150, 150);
            check(a[0] > 200 && a[1] < 20 && b[0] > 200 && b[1] < 20, `Mesh tint mismatch: ${a} vs ${b}`);
            custom.setTint(0x0000ff);
            quad.setTint2(0x0000ff).setTintMode(Phaser.TintModes.MULTIPLY_ADD);
            await frame(game);
            const next = capture(game.canvas);
            check(pixel(next, 50, 150)[2] > 200 && pixel(next, 50, 150)[0] < 20, 'Reused custom batch lost its tint');
            check(pixel(next, 150, 150)[0] > 200 && pixel(next, 150, 150)[2] > 200, 'Mesh2D secondary tint not applied');
            check(updates > 0, 'Animated mesh was not added to the Update List');
            custom.destroy();
            quad.destroy();
            sprite.destroy();
        });
    }
}

async function main() {
    await test('GetRandom suffix and explicit length', () => {
        const original = Math.random;
        try {
            Math.random = () => 0.999999;
            check(GetRandom(['a', 'b', 'c'], 1) === 'c', 'Suffix selected past end');
            check(GetRandom(['a', 'b', 'c', 'd'], 1, 2) === 'c', 'Length interpreted as end index');
        } finally {
            Math.random = original;
        }
    });
    for (const [label, type, sdfShapes] of [
        ['Canvas', Phaser.CANVAS, false], ['WebGL legacy', Phaser.WEBGL, false], ['WebGL SDF', Phaser.WEBGL, true]
    ]) {
        let game;
        await new Promise((resolve, reject) => {
            const timeout = setTimeout(() => reject(new Error(`${label} timed out`)), 30000);
            game = new Phaser.Game({
                type, width: 320, height: 240, backgroundColor: '#000000',
                audio: { noAudio: true }, banner: false,
                render: { sdfShapes, preserveDrawingBuffer: true, antialias: true },
                scene: { create() {
                    runScene(this, label).then(resolve, reject).finally(() => clearTimeout(timeout));
                } }
            });
        });
        await new Promise(resolve => { game.events.once('destroy', resolve); game.destroy(true); });
    }
}
main().catch(error => report.failures.push(error.stack)).finally(() => { window.upgradeResults = report; });
