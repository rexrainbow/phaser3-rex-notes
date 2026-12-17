import { Renderer as PhaserRenderer } from 'phaser';
import GradientWebGL from './GradientWebGL.js';
/*
shapeData: {
    fillColor, 
    fillAlpha, 
    pathData, 
    pathIndexes  // Earcut(pathData)
}
*/

var Utils = PhaserRenderer.WebGL.Utils;

var FillPathWebGL = function (drawingContext, submitter, calcMatrix, gameObject, shapeData, alpha, dx, dy) {
    // This is very similar to the FillPath RenderNode, but it already
    // has access to the Earcut indexes, so it doesn't need to calculate them.

    var gradient;
    if (gameObject.fillGradient) {
        gradient = GradientWebGL(drawingContext, submitter, gameObject.fillGradient, alpha, dx, dy);
        if (!gradient) {
            return;
        }
    }
    var fillTintColor = Utils.getTintAppendFloatAlpha(shapeData.fillColor, shapeData.fillAlpha * alpha);

    var path = shapeData.pathData;
    var pathIndexes = shapeData.pathIndexes;

    var length = path.length;
    var pathIndex, pointX, pointY, x, y;

    var vertices = Array(length * 2);
    var colors = Array(length);
    var coords = (gradient) ? Array(length) : null;

    var verticesIndex = 0;
    var colorsIndex = 0;

    for (pathIndex = 0; pathIndex < length; pathIndex += 2) {
        pointX = path[pathIndex] - dx;
        pointY = path[pathIndex + 1] - dy;

        if (gradient) {
            var values = gradient.values;
            coords[verticesIndex] = values[0] * pointX + values[2] * pointY + values[4];
            coords[verticesIndex + 1] = values[1] * pointX + values[3] * pointY + values[5];
        }

        // Transform the point.
        x = calcMatrix.getX(pointX, pointY);
        y = calcMatrix.getY(pointX, pointY);

        vertices[verticesIndex++] = x;
        vertices[verticesIndex++] = y;
        colors[colorsIndex++] = fillTintColor;
    }

    if (gradient) {
        gradient.node.batchGradient(
            drawingContext, pathIndexes, vertices, coords,
            gradient.values[6], gradient.values[7], gradient.tint, gameObject.lighting
        );
    } else {
        submitter.batch(drawingContext, pathIndexes, vertices, colors, gameObject.lighting);
    }
};

export default FillPathWebGL;
