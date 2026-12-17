import GradientCanvas from './GradientCanvas.js';

var LineStyleCanvas = function (ctx, src, altColor, altAlpha, dx, dy, gameObject)
{
    gameObject = gameObject || src;
    if (gameObject.strokeGradient && altColor === undefined) {
        var gradient = GradientCanvas(ctx, gameObject.strokeGradient, dx, dy);
        if (!gradient || !(gameObject.lineWidth > 0)) {
            return false;
        }
        ctx.strokeStyle = gradient;
        ctx.lineWidth = gameObject.lineWidth;
    } else {
        var strokeColor = (altColor) ? altColor : src.strokeColor;
        var strokeAlpha = (altAlpha) ? altAlpha : src.strokeAlpha;

        var red = ((strokeColor & 0xFF0000) >>> 16);
        var green = ((strokeColor & 0xFF00) >>> 8);
        var blue = (strokeColor & 0xFF);

        ctx.strokeStyle = 'rgba(' + red + ',' + green + ',' + blue + ',' + strokeAlpha + ')';
        ctx.lineWidth = src.lineWidth;
    }
    return true;
};

export default LineStyleCanvas;
