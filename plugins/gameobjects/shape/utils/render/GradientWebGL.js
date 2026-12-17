import { Renderer as PhaserRenderer } from 'phaser';

const GetTint = PhaserRenderer.WebGL.Utils.getTintAppendFloatAlpha;
const FillState = { values: Array(8).fill(0), node: null, tint: 0 };
const StrokeState = { values: Array(8).fill(0), node: null, tint: 0 };

var GradientWebGL = function (drawingContext, submitter, gradient, alpha, dx, dy, forStroke) {
    var state = (forStroke) ? StrokeState : FillState;
    var values = state.values;
    var x = gradient.x0 - dx;
    var y = gradient.y0 - dy;
    var a = gradient.x1 - gradient.x0;
    var b = gradient.y1 - gradient.y0;
    var scale = (gradient.radial) ? gradient.r1 - gradient.r0 : a * a + b * b;

    if (!(scale > 0 && scale < Infinity)) {
        return null;
    }

    // Match the coordinate format consumed by Phaser 4.3's gradient batch nodes.
    if (gradient.radial) {
        values[0] = 1 / scale;
        values[1] = 0;
        values[2] = 0;
        values[3] = 1 / scale;
        values[4] = -x / scale;
        values[5] = -y / scale;
        values[6] = gradient.r0 / scale;
    } else {
        values[0] = a / scale;
        values[1] = 0;
        values[2] = b / scale;
        values[3] = 0;
        values[4] = -(x * a + y * b) / scale;
        values[5] = 0;
        values[6] = -1;
    }

    var node = (submitter.batchGradient) ? submitter : drawingContext.renderer.renderNodes.getNode('BatchHandlerShape');
    values[7] = node.getGradientRow(drawingContext, gradient.stops);
    state.node = node;
    state.tint = GetTint(0xffffff, alpha);
    return state;
};

export default GradientWebGL;
