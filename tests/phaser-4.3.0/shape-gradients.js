import RoundRectangle from '../../plugins/gameobjects/shape/roundrectangle/RoundRectangle.js';
import QuadShape from '../../plugins/gameobjects/shape/quad/Quad.js';
import CustomShapes from '../../plugins/gameobjects/shape/customshapes/CustomShapes.js';
import Triangle from '../../plugins/gameobjects/shape/triangle/Triangle.js';

export default async function RunShapeGradientTests(scene, label, helpers) {
    const { test, check, frame, capture, pixel } = helpers;
    const game = scene.game;
    const add = object => scene.add.existing(object);
    const stops = [0xff0000, { color: 0x00ff00, offset: 0.4 }, 0x0000ff];
    let count = 0;
    const group = async (name, run) => { count++; await test(`${label}: gradient ${name}`, run); };
    const near = (actual, expected, message, tolerance = 5) => {
        check(actual.every((value, index) => Math.abs(value - expected[index]) <= tolerance),
            `${message}: ${actual} vs ${expected}`);
    };
    const native = () => scene.add.rectangle(180, 30, 100, 60).setOrigin(0);
    const makeCompound = () => add(new CustomShapes(scene, {
        x: 20, y: 30, width: 100, height: 60,
        create: { rectangle: 'left', triangle: 'right' },
        update() {
            this.getShape('left').setTopLeftPosition(0, 0).setSize(50, 60)
                .fillStyle(0xffffff).lineStyle(2, 0xffffff);
            this.getShape('right').setP0(50, 0).setP1(100, 0).setP2(100, 60)
                .fillStyle(0xffffff).lineStyle(2, 0xffffff);
        }
    })).setOrigin(0);
    const factories = [
        () => add(new RoundRectangle(scene, 20, 30, 100, 60, 0)).setOrigin(0),
        () => add(new QuadShape(scene, { x: 20, y: 30, width: 100, height: 60 })).setOrigin(0),
        makeCompound
    ];
    const compare = (data, samples, name) => {
        for (const [x, y] of samples) {
            near(pixel(data, 20 + x, 30 + y), pixel(data, 180 + x, 30 + y), name);
        }
    };
    for (const [method, args, samples] of [
        ['setFillLinearGradient', [0, 0, 100, 0, stops], [[10, 20], [30, 20], [70, 10], [90, 30]]],
        ['setFillRadialGradient', [20, 15, 0, 85, stops], [[10, 20], [30, 20], [70, 10], [90, 30]]],
        ['setStrokeLinearGradient', [8, 0, 0, 100, 60, stops], [[20, -2], [30, 0], [70, -2], [80, 0]]],
        ['setStrokeRadialGradient', [8, 10, 0, 0, 100, stops], [[20, -2], [30, 0], [70, -2], [80, 0]]]
    ]) {
        await group(method, async () => {
            for (const make of factories) {
                const rex = make();
                const reference = native();
                try {
                    check(rex[method](...args) === rex, 'Gradient setters must remain chainable');
                    reference[method](...args);
                    await frame(game);
                    compare(capture(game.canvas), samples, `${method} ${rex.type}`);
                } finally {
                    rex.destroy();
                    reference.destroy();
                }
            }
        });
    }
    await group('transparent stops, origin and parent transforms', async () => {
        const rex = add(new RoundRectangle(scene, 0, 0, 100, 60, 0)).setOrigin(0.3, 0.7);
        const reference = scene.add.rectangle(0, 0, 100, 60).setOrigin(0.3, 0.7);
        const a = scene.add.container(60, 110, [rex]).setRotation(0.25).setScale(0.85, 0.8).setAlpha(0.7);
        const b = scene.add.container(220, 110, [reference]).setRotation(0.25).setScale(0.85, 0.8).setAlpha(0.7);
        const alphaStops = [{ color: 0xff0000, alpha: 0.2 }, { color: 0x0000ff, alpha: 0.9 }];
        try {
            rex.setFillLinearGradient(0, 0, 100, 0, alphaStops).setAlpha(0.8);
            reference.setFillLinearGradient(0, 0, 100, 0, alphaStops).setAlpha(0.8);
            await frame(game);
            const data = capture(game.canvas);
            const matrix = rex.getWorldTransformMatrix();
            for (const [x, y] of [[10, 20], [30, 25], [60, 30], [85, 45]]) {
                const point = matrix.transformPoint(x - 30, y - 42);
                const px = Math.round(point.x);
                const py = Math.round(point.y);
                near(pixel(data, px, py), pixel(data, px + 160, py), 'Transformed alpha gradient');
                check(pixel(data, px, py)[0] + pixel(data, px, py)[2] > 10, 'Gradient disappeared');
            }
        } finally {
            a.destroy();
            b.destroy();
        }
    });
    await group('hard stops and reversed radial radii', async () => {
        const rex = factories[0]();
        const reference = native();
        try {
            const hardStops = [
                { color: 0xff0000, offset: 0 }, { color: 0xff0000, offset: 0.5 },
                { color: 0x0000ff, offset: 0.5 }, { color: 0x0000ff, offset: 1 }
            ];
            rex.setFillLinearGradient(0, 0, 100, 0, hardStops);
            reference.setFillLinearGradient(0, 0, 100, 0, hardStops);
            await frame(game);
            compare(capture(game.canvas), [[10, 20], [40, 20], [60, 20], [90, 20]], 'Hard stop');
            rex.setFillRadialGradient(0, 0, 100, 10, stops);
            reference.setFillRadialGradient(0, 0, 100, 10, stops);
            await frame(game);
            compare(capture(game.canvas), [[10, 20], [40, 20], [60, 20], [90, 20]], 'Reversed radii');
        } finally {
            rex.destroy();
            reference.destroy();
        }
    });
    await group('zero-length gradients do not reuse a previous style', async () => {
        for (const make of factories.slice(0, 2)) {
            const rex = make();
            try {
                rex.setFillStyle(0xff0000);
                await frame(game);
                for (const [method, args] of [
                    ['setFillLinearGradient', [10, 20, 10, 20, stops]],
                    ['setFillRadialGradient', [10, 20, 30, 30, stops]]
                ]) {
                    rex[method](...args);
                    await frame(game);
                    near(pixel(capture(game.canvas), 70, 60), [0, 0, 0, 255], method, 0);
                }
                rex.setFillStyle();
                for (const [method, args] of [
                    ['setStrokeLinearGradient', [8, 10, 20, 10, 20, stops]],
                    ['setStrokeRadialGradient', [8, 10, 20, 30, 30, stops]]
                ]) {
                    rex[method](...args);
                    await frame(game);
                    near(pixel(capture(game.canvas), 50, 30), [0, 0, 0, 255], method, 0);
                }
            } finally {
                rex.destroy();
            }
        }
    });
    await group('independent fill/stroke and solid transitions', async () => {
        for (const make of factories.slice(0, 2)) {
            const rex = make();
            const reference = native();
            try {
                rex.setFillLinearGradient(0, 0, 100, 0, stops).setStrokeRadialGradient(8, 0, 0, 0, 100, stops);
                reference.setFillLinearGradient(0, 0, 100, 0, stops).setStrokeRadialGradient(8, 0, 0, 0, 100, stops);
                rex.setFillStyle(0x00ff00, 0.5);
                reference.setFillStyle(0x00ff00, 0.5);
                check(rex.fillGradient === null && rex.strokeGradient !== null, 'Fill reset cleared the wrong channel');
                await frame(game);
                compare(capture(game.canvas), [[20, 20], [50, 30], [30, 0], [70, 0]], 'Fill transition');
                rex.setStrokeStyle(8, 0xff00ff, 0.5);
                reference.setStrokeStyle(8, 0xff00ff, 0.5);
                check(rex.strokeGradient === null, 'Solid stroke did not clear gradient');
                await frame(game);
                compare(capture(game.canvas), [[20, 20], [50, 30], [30, 0], [70, 0]], 'Stroke transition');
                rex.setFillStyle().setStrokeStyle();
                await frame(game);
                near(pixel(capture(game.canvas), 70, 60), [0, 0, 0, 255], 'Disable styles', 0);
            } finally {
                rex.destroy();
                reference.destroy();
            }
        }
    });
    await group('procedural geometry rebuild after style changes', async () => {
        const rex = add(new Triangle(scene, { x: 20, y: 30, width: 100, height: 60 })).setOrigin(0);
        const reference = native();
        try {
            rex.updateData();
            check(!rex.dirty, 'Initial procedural update did not complete');
            rex.setFillLinearGradient(0, 0, 100, 0, stops);
            check(rex.dirty, 'Gradient did not mark procedural geometry dirty');
            reference.setFillLinearGradient(0, 0, 100, 0, stops);
            await frame(game);
            compare(capture(game.canvas), [[10, 30], [30, 30], [60, 30]], 'Procedural fill');
            rex.setStrokeLinearGradient(8, 0, 0, 100, 0, stops);
            await frame(game);
            check(rex.getShape('triangle').isStroked, 'Gradient failed to enable procedural stroke');
            rex.setFillStyle(0x00ff00, 1).setStrokeStyle(8, 0x0000ff, 1);
            check(rex.fillGradient === null && rex.strokeGradient === null && rex.dirty, 'Solid styles did not invalidate procedural state');
            await frame(game);
            near(pixel(capture(game.canvas), 40, 60), [0, 255, 0, 255], 'Procedural solid fill', 1);
        } finally {
            rex.destroy();
            reference.destroy();
        }
    });
    await group('gradient ignores solid-channel color and alpha properties', async () => {
        for (const make of factories.slice(0, 2)) {
            const rex = make();
            const reference = native();
            try {
                rex.setFillLinearGradient(0, 0, 100, 0, stops).setStrokeLinearGradient(8, 0, 0, 100, 0, stops);
                reference.setFillLinearGradient(0, 0, 100, 0, stops).setStrokeLinearGradient(8, 0, 0, 100, 0, stops);
                rex.fillAlpha = 0;
                rex.strokeAlpha = 0;
                rex.fillColor = null;
                rex.strokeColor = null;
                await frame(game);
                compare(capture(game.canvas), [[20, 20], [70, 20], [20, 0], [70, 0]], 'Ignored solid channels');
                rex.setFillStyle().setStrokeStyle();
                check(!rex.isFilled && !rex.isStroked, 'Solid reset did not disable gradient channels');
            } finally {
                rex.destroy();
                reference.destroy();
            }
        }
    });
    await group('dashed stroke keeps one continuous gradient', async () => {
        const rex = factories[1]();
        const reference = native();
        try {
            rex.setStrokeLinearGradient(6, 0, 0, 100, 0, stops).setDashPattern([10, 10]);
            reference.setStrokeLinearGradient(6, 0, 0, 100, 0, stops);
            await frame(game);
            const data = capture(game.canvas);
            compare(data, [[5, 0], [25, 0], [45, 0], [65, 0], [85, 0]], 'Dashed stroke');
            near(pixel(data, 35, 30), [0, 0, 0, 255], 'Dash gap', 0);
        } finally {
            rex.destroy();
            reference.destroy();
        }
    });
    await group('compound visibility and shared coordinates', async () => {
        const rex = add(new CustomShapes(scene, {
            x: 20, y: 30, width: 100, height: 60,
            create: { rectangle: ['visible', 'hidden', 'disabled'] },
            update() {
                this.getShape('visible').setTopLeftPosition(10, 10).setSize(30, 40).fillStyle(0xffffff);
                this.getShape('hidden').setTopLeftPosition(45, 10).setSize(20, 40).fillStyle(0xffffff).setVisible(false);
                this.getShape('disabled').setTopLeftPosition(70, 10).setSize(20, 40).fillStyle();
            }
        })).setOrigin(0);
        const reference = native();
        try {
            rex.setFillLinearGradient(0, 0, 100, 0, stops);
            reference.setFillLinearGradient(0, 0, 100, 0, stops);
            await frame(game);
            const data = capture(game.canvas);
            compare(data, [[15, 20], [35, 20]], 'Nonzero geometry offset');
            for (const x of [5, 50, 80]) {
                near(pixel(data, 20 + x, 50), [0, 0, 0, 255], 'Hidden/disabled geometry', 0);
            }
            rex.setFillStyle(0x00ff00, 1);
            await frame(game);
            check(rex.fillGradient === null, 'Compound solid style did not clear global gradient');
        } finally {
            rex.destroy();
            reference.destroy();
        }
    });
    await group('palette growth and mixed draw order', async () => {
        const objects = [];
        try {
            for (let i = 0; i < 20; i++) {
                const x = 10 + (i % 5) * 25;
                const y = 20 + Math.floor(i / 5) * 25;
                const color = ((30 + i * 10) << 16) | 0x003080;
                const rex = add(new RoundRectangle(scene, x, y, 20, 20, 0)).setOrigin(0);
                rex.setFillLinearGradient(0, 0, 20, 0, [color, color]);
                objects.push(rex);
            }
            const overlay = scene.add.rectangle(10, 20, 20, 20, 0x00ff00).setOrigin(0);
            objects.push(overlay);
            await frame(game);
            const data = capture(game.canvas);
            near(pixel(data, 15, 25), [0, 255, 0, 255], 'Gradient draw order', 1);
            for (let i = 1; i < 20; i++) {
                near(pixel(data, 15 + (i % 5) * 25, 25 + Math.floor(i / 5) * 25), [30 + i * 10, 48, 128, 255], 'Palette growth', 3);
            }
        } finally {
            objects.forEach(object => object.destroy());
        }
    });
    return count;
}
