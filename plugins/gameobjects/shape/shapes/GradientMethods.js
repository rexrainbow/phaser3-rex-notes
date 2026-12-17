import { GameObjects as PhaserGameObjects } from 'phaser';

const Shape = PhaserGameObjects.Shape.prototype;

var PrepareFill = function (gameObject) {
    // Procedural shapes use these values to enable their constituent geometry.
    gameObject.setFillStyle((gameObject.fillColor == null) ? 0xffffff : gameObject.fillColor, 1);
};

var PrepareStroke = function (gameObject, lineWidth) {
    gameObject.setStrokeStyle(lineWidth, (gameObject.strokeColor == null) ? 0xffffff : gameObject.strokeColor, 1);
};

export default {
    setFillLinearGradient(x0, y0, x1, y1, stops) {
        PrepareFill(this);
        Shape.setFillLinearGradient.call(this, x0, y0, x1, y1, stops);
        this.dirty = true;
        return this;
    },

    setFillRadialGradient(x, y, innerRadius, outerRadius, stops) {
        PrepareFill(this);
        Shape.setFillRadialGradient.call(this, x, y, innerRadius, outerRadius, stops);
        this.dirty = true;
        return this;
    },

    setStrokeLinearGradient(lineWidth, x0, y0, x1, y1, stops) {
        PrepareStroke(this, lineWidth);
        Shape.setStrokeLinearGradient.call(this, lineWidth, x0, y0, x1, y1, stops);
        this.dirty = true;
        return this;
    },

    setStrokeRadialGradient(lineWidth, x, y, innerRadius, outerRadius, stops) {
        PrepareStroke(this, lineWidth);
        Shape.setStrokeRadialGradient.call(this, lineWidth, x, y, innerRadius, outerRadius, stops);
        this.dirty = true;
        return this;
    }
};
