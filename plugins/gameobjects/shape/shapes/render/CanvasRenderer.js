import { Renderer as PhaserRenderer } from 'phaser';
const SetTransform = PhaserRenderer.Canvas.SetTransform;

var CanvasRenderer = function (renderer, src, camera, parentMatrix) {
    src.updateData();
    camera.addToRenderList(src);

    var ctx = renderer.currentContext;

    if (SetTransform(renderer, ctx, src, camera, parentMatrix)) {
        ctx.lineJoin = src.lineJoin || 'miter';
        ctx.miterLimit = Math.max((src.miterLimit === undefined) ? 10 : src.miterLimit, 1);

        var dx = src._displayOriginX;
        var dy = src._displayOriginY;

        var shapes = src.geom,
            shape;
        for (var i = 0, cnt = shapes.length; i < cnt; i++) {
            shape = shapes[i];
            if (shape.visible) {
                shape.canvasRender(ctx, dx, dy, src);
            }
        }

        //  Restore the context saved in SetTransform
        ctx.restore();
    }
};

export default CanvasRenderer;
