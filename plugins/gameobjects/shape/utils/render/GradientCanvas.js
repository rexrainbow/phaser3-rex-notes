var GradientCanvas = function (ctx, gradient, dx, dy) {
    var radial = gradient.radial;
    var length = (radial) ? gradient.r1 - gradient.r0 :
        Math.pow(gradient.x1 - gradient.x0, 2) + Math.pow(gradient.y1 - gradient.y0, 2);

    if (!(length > 0 && length < Infinity)) {
        return null;
    }

    var x = gradient.x0 - dx;
    var y = gradient.y0 - dy;
    var result;
    if (radial) {
        result = ctx.createRadialGradient(x, y, gradient.r0, x, y, gradient.r1);
    } else {
        result = ctx.createLinearGradient(x, y, gradient.x1 - dx, gradient.y1 - dy);
    }

    var stops = gradient.stops;
    for (var i = 0; i < stops.offsets.length; i++) {
        var color = stops.colors[i];
        result.addColorStop(stops.offsets[i],
            'rgba(' + ((color >>> 16) & 255) + ',' + ((color >>> 8) & 255) + ',' + (color & 255) + ',' + stops.alphas[i] + ')');
    }
    return result;
};

export default GradientCanvas;
