import GradientCanvas from './GradientCanvas.js';

var FillStyleCanvas = function (ctx, src, altColor, altAlpha, dx, dy, gameObject)
{
    gameObject = gameObject || src;
    if (gameObject.fillGradient && altColor === undefined) {
        var gradient = GradientCanvas(ctx, gameObject.fillGradient, dx, dy);
        if (!gradient) {
            return false;
        }
        ctx.fillStyle = gradient;
    } else {
        var fillColor = (altColor) ? altColor : src.fillColor;
        var fillAlpha = (altAlpha) ? altAlpha : src.fillAlpha;

        var red = ((fillColor & 0xFF0000) >>> 16);
        var green = ((fillColor & 0x00FF00) >>> 8);
        var blue = (fillColor & 0x0000FF);

        ctx.fillStyle = 'rgba(' + red + ',' + green + ',' + blue + ',' + fillAlpha + ')';
    }
    return true;
};

export default FillStyleCanvas;
