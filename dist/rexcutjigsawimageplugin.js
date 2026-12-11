(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory(require('phaser')) :
    typeof define === 'function' && define.amd ? define(['phaser'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.rexcutjigsawimageplugin = factory(global.Phaser));
})(this, (function (phaser) { 'use strict';

    var Draw = function (frameName, callback, scope) {
        var index = this.getFrameIndex(frameName);
        if (index === -1) {
            index = this.getFrameIndex(undefined);
        }
        if (index === -1) {
            console.warn('Does not have free space.');
            return this;
        }

        // Clear frame space
        var tl = this.getTopLeftPosition(index),
            outerX = tl.x,
            outerY = tl.y,
            cellPadding = this.cellPadding,
            innerX = outerX + cellPadding,
            innerY = outerY + cellPadding;

        ClearFrame.call(this, outerX, outerY, this.outerCellWidth, this.outerCellHeight);

        // Draw frame
        var frameSize = {
            width: this.cellWidth,
            height: this.cellHeight
        };

        var drawCallback = (this.useDynamicTexture) ? DrawDynamicTexture : DrawCanvasTexture;
        drawCallback.call(this, innerX, innerY, frameSize, callback, scope);
        // frameSize might be changed

        this.texture.add(frameName, 0, innerX, innerY, frameSize.width, frameSize.height);
        this.addFrameName(index, frameName);
        this.dirty = true;

        return this;
    };

    var ClearFrame = function (x, y, width, height) {
        if (this.useDynamicTexture) {
            this.texture.clear(x, y, width, height);
        } else {
            this.context.clearRect(x, y, width, height);
        }
    };

    var DrawCanvasTexture = function (x, y, frameSize, callback, scope) {
        var context = this.context;

        context.save();
        context.translate(x, y);

        // Draw cell
        if (scope) {
            callback.call(scope, this.canvas, context, frameSize);
        } else {
            callback(this.canvas, context, frameSize);
        }
        // frameSize might be changed

        context.restore();
    };

    var DrawDynamicTexture = function (x, y, frameSize, callback, scope) {
        var texture = this.texture;

        // Draw cell
        texture.camera.setScroll(-x, -y);

        if (scope) {
            callback.call(scope, texture, frameSize);
        } else {
            callback(texture, frameSize);
        }
        // frameSize might be changed

        texture.render();

        texture.camera.setScroll(0, 0);

    };

    var GetDisplayWidth = function (gameObject) {
        if (gameObject.displayWidth !== undefined) {
            return gameObject.displayWidth;
        } else {
            return gameObject.width;
        }
    };

    var GetDisplayHeight = function (gameObject) {
        if (gameObject.displayHeight !== undefined) {
            return gameObject.displayHeight;
        } else {
            return gameObject.height;
        }
    };

    var PI2 = Math.PI * 2;
    var RIGHT_ANGLE_EPSILON = 0.000001;

    var NormalizeRotation = function (rotation) {
        if (rotation === undefined) {
            rotation = 0;
        }

        rotation = rotation % PI2;
        if (rotation < 0) {
            rotation += PI2;
        }

        return rotation;
    };

    var NeedRotatedBounds = function (rotation) {
        rotation = NormalizeRotation(rotation);

        return (
            (Math.abs(Math.sin(rotation)) > RIGHT_ANGLE_EPSILON) &&
            (Math.abs(Math.cos(rotation)) > RIGHT_ANGLE_EPSILON)
        );
    };

    var GetAxisAlignedBounds = function (width, height, originX, originY, rotation, out) {
        if (out === undefined) {
            out = {};
        }

        rotation = NormalizeRotation(rotation);

        var sin = Math.sin(rotation);
        var cos = Math.cos(rotation);

        if (Math.abs(sin) <= RIGHT_ANGLE_EPSILON) {
            out.width = width;
            out.height = height;

            if (cos >= 0) {
                out.x = originX * width;
                out.y = originY * height;
            } else {
                out.x = (1 - originX) * width;
                out.y = (1 - originY) * height;
            }
        } else {
            out.width = height;
            out.height = width;

            if (sin > 0) {
                out.x = (1 - originY) * height;
                out.y = originX * width;
            } else {
                out.x = originY * height;
                out.y = (1 - originX) * width;
            }
        }

        return out;
    };

    var GetRotatedBounds = function (width, height, originX, originY, rotation, out) {
        if (out === undefined) {
            out = {};
        }

        var left = -originX * width;
        var right = left + width;
        var top = -originY * height;
        var bottom = top + height;

        var cos = Math.cos(rotation);
        var sin = Math.sin(rotation);

        var x0 = (left * cos) - (top * sin);
        var y0 = (left * sin) + (top * cos);
        var x1 = (right * cos) - (top * sin);
        var y1 = (right * sin) + (top * cos);
        var x2 = (right * cos) - (bottom * sin);
        var y2 = (right * sin) + (bottom * cos);
        var x3 = (left * cos) - (bottom * sin);
        var y3 = (left * sin) + (bottom * cos);

        var minX = Math.min(x0, x1, x2, x3);
        var minY = Math.min(y0, y1, y2, y3);
        var maxX = Math.max(x0, x1, x2, x3);
        var maxY = Math.max(y0, y1, y2, y3);

        out.x = -minX;
        out.y = -minY;
        out.width = maxX - minX;
        out.height = maxY - minY;

        return out;
    };

    var Paste = function (frameName, gameObject) {
        var srcWidth = Math.abs(GetDisplayWidth(gameObject)),
            srcHeight = Math.abs(GetDisplayHeight(gameObject));
        var rotation = (gameObject.rotation !== undefined) ? gameObject.rotation : 0;
        var originX = (gameObject.originX !== undefined) ? gameObject.originX : 0;
        var originY = (gameObject.originY !== undefined) ? gameObject.originY : 0;
        var alpha = (gameObject.alpha !== undefined) ? gameObject.alpha : 1;
        var flipX = !!gameObject.flipX;
        var flipY = !!gameObject.flipY;
        var needRotatedBounds = NeedRotatedBounds(rotation);

        var bounds = {};
        if (needRotatedBounds) {
            GetRotatedBounds(srcWidth, srcHeight, originX, originY, rotation, bounds);
        } else {
            GetAxisAlignedBounds(srcWidth, srcHeight, originX, originY, rotation, bounds);
        }

        var fitScale = Math.max((bounds.width / this.cellWidth), (bounds.height / this.cellHeight), 1);
        var drawWidth = srcWidth / fitScale;
        var drawHeight = srcHeight / fitScale;

        if (needRotatedBounds) {
            GetRotatedBounds(drawWidth, drawHeight, originX, originY, rotation, bounds);
        } else {
            GetAxisAlignedBounds(drawWidth, drawHeight, originX, originY, rotation, bounds);
        }

        var drawCallback;
        if (this.useDynamicTexture) {
            var scaleX = ((gameObject.scaleX !== undefined) ? gameObject.scaleX : 1) / fitScale;
            var scaleY = ((gameObject.scaleY !== undefined) ? gameObject.scaleY : 1) / fitScale;
            if (flipX) {
                scaleX *= -1;
            }
            if (flipY) {
                scaleY *= -1;
            }

            drawCallback = function (texture, frameSize) {
                frameSize.width = bounds.width;
                frameSize.height = bounds.height;

                texture.capture(gameObject, {
                    transform: 'local',
                    x: bounds.x,
                    y: bounds.y,
                    rotation: rotation,
                    originX: originX,
                    originY: originY,
                    scaleX: scaleX,
                    scaleY: scaleY
                });
            };

        } else {
            var drawX = bounds.x;
            var drawY = bounds.y;
            var left = -originX * drawWidth;
            var top = -originY * drawHeight;
            var flipScaleX = (((gameObject.scaleX !== undefined) && (gameObject.scaleX < 0)) !== flipX) ? -1 : 1;
            var flipScaleY = (((gameObject.scaleY !== undefined) && (gameObject.scaleY < 0)) !== flipY) ? -1 : 1;

            var srcCanvas = gameObject.canvas;
            var srcFrame = gameObject.frame;
            if (srcCanvas || srcFrame) {
                drawCallback = function (canvas, context, frameSize) {
                    frameSize.width = bounds.width;
                    frameSize.height = bounds.height;

                    context.save();
                    context.globalAlpha = alpha;
                    context.translate(drawX, drawY);
                    context.rotate(rotation);
                    context.scale(flipScaleX, flipScaleY);

                    if (srcCanvas) {
                        context.drawImage(srcCanvas, left, top, drawWidth, drawHeight);
                    } else {
                        context.drawImage(
                            srcFrame.source.image,
                            srcFrame.cutX, srcFrame.cutY, srcFrame.cutWidth, srcFrame.cutHeight,
                            left, top, drawWidth, drawHeight
                        );
                    }

                    context.restore();
                };

            } else {
                console.warn(`Can't get content from game object.`);
                return this;
            }

        }

        this.draw(frameName, drawCallback);

        return this;
    };

    var AddEmptyFrame = function (frameName, width, height) {
        if (width === undefined) {
            width = this.cellWidth;
        }
        if (height === undefined) {
            height = this.cellHeight;
        }

        var drawCallback;
        if (this.useDynamicTexture) {
            drawCallback = function (texture, frameSize) {
                frameSize.width = width;
                frameSize.height = height;
            };
        } else {
            drawCallback = function (canvas, context, frameSize) {
                frameSize.width = width;
                frameSize.height = height;
            };
        }
        this.draw(frameName, drawCallback);

        return this;
    };

    var RemoveMethods = {
        // Remove a frame
        remove(frameName) {
            var index = this.getFrameIndex(frameName);
            if (index === -1) {
                return this;
            }

            this.addFrameName(index, undefined);
            this.texture.remove(frameName);

            // Don't clear canvas

            return this;
        },

        // Remove all frames
        clear() {
            for (var i, cnt = this.frameNames.length; i < cnt; i++) {
                var frameName = this.frameNames[i];
                if (frameName !== undefined) {
                    this.addFrameName(index, undefined);
                    this.texture.remove(frameName);
                }
            }

            return this;
        }
    };

    var AddToBitmapFont = function () {
        var textureKey = this.texture.key;
        // Don't add a new font data, reuse current font data
        var cacheData = this.bitmapFontCache.get(textureKey);
        if (!cacheData) {
            cacheData = {
                data: {
                    retroFont: true,
                    font: textureKey,
                    size: this.cellWidth,
                    lineHeight: this.cellHeight,
                    chars: {}
                },
                texture: textureKey,
                frame: null,
            };
            this.bitmapFontCache.add(textureKey, cacheData);
        }
        var charData = cacheData.data.chars;    

        var letters = this.frameNames;
        for (var i = 0, cnt = letters.length; i < cnt; i++) {
            var char = letters[i];
            if (char === undefined) {
                continue;
            }

            var frame = this.texture.get(char);
            var x = frame.cutX,
                y = frame.cutY,
                width = frame.cutWidth,
                height = frame.cutHeight;

            charData[char.charCodeAt(0)] = {
                x: x, y: y,
                width: width, height: height,
                centerX: x + (width / 2),
                centerY: y + (height / 2),
                xOffset: 0,
                yOffset: 0,
                xAdvance: width,
                data: {},
                kerning: {},
                u0: frame.u0,
                v0: frame.v0,
                u1: frame.u1,
                v1: frame.v1
            };
        }

        return this;
    };

    var methods = {
        draw: Draw,
        paste: Paste,
        addEmptyFrame: AddEmptyFrame,

        addToBitmapFont: AddToBitmapFont,
    };

    Object.assign(
        methods,
        RemoveMethods
    );

    const GameClass = phaser.Game;
    var IsGame = function (object) {
        return (object instanceof GameClass);
    };

    const SceneClass = phaser.Scene;
    var IsSceneObject = function (object) {
        return (object instanceof SceneClass);
    };

    var GetGame = function (object) {
        if ((object == null) || (typeof (object) !== 'object')) {
            return null;
        } else if (IsGame(object)) {
            return object;
        } else if (IsGame(object.game)) {
            return object.game;
        } else if (IsSceneObject(object)) { // object = scene object
            return object.sys.game;
        } else if (IsSceneObject(object.scene)) { // object = game object
            return object.scene.sys.game;
        }
    };

    var CreateTexture = function (game, key, width, height, useDynamicTexture) {
        game = GetGame(game);

        if (useDynamicTexture === undefined) {
            useDynamicTexture = false;
        }

        var textureManager = game.textures;

        if (textureManager.exists(key)) {
            textureManager.remove(key);
        }

        var methodName = (useDynamicTexture) ? 'addDynamicTexture' : 'createCanvas';

        return textureManager[methodName](key, width, height);
    };

    const IsPlainObject = phaser.Utils.Objects.IsPlainObject;
    const GetValue = phaser.Utils.Objects.GetValue;

    class FrameManager {
        constructor(scene, key, width, height, cellWidth, cellHeight, fillColor, useDynamicTexture) {
            var columns, rows, cellPadding;
            if (IsPlainObject(key)) {
                var config = key;
                key = GetValue(config, 'key');
                width = GetValue(config, 'width');
                height = GetValue(config, 'height');
                cellWidth = GetValue(config, 'cellWidth');
                cellHeight = GetValue(config, 'cellHeight');
                cellPadding = GetValue(config, 'cellPadding', 0);
                columns = GetValue(config, 'columns');
                rows = GetValue(config, 'rows');
                fillColor = GetValue(config, 'fillColor');
                useDynamicTexture = GetValue(config, 'useDynamicTexture');
            } else {
                if (typeof (fillColor) === 'boolean') {
                    useDynamicTexture = fillColor;
                    fillColor = undefined;
                }
            }

            if (cellWidth === undefined) {
                cellWidth = 64;
            }

            if (cellHeight === undefined) {
                cellHeight = 64;
            }

            if (cellPadding === undefined) {
                cellPadding = 0;
            }

            this.scene = scene;
            this.cellWidth = cellWidth;
            this.cellHeight = cellHeight;
            this.cellPadding = cellPadding;
            this.outerCellWidth = cellWidth + (cellPadding * 2);
            this.outerCellHeight = cellHeight + (cellPadding * 2);

            if (columns) {
                width = this.outerCellWidth * columns;
            } else {
                if (width === undefined) {
                    width = 4096;
                }
                columns = Math.floor(width / this.outerCellWidth);
            }

            if (rows) {
                height = this.outerCellHeight * rows;
            } else {
                if (height === undefined) {
                    height = 4096;
                }
                rows = Math.floor(height / this.outerCellHeight);
            }

            if (useDynamicTexture === undefined) {
                useDynamicTexture = false;
            }

            var game = GetGame(scene);

            this.useDynamicTexture = useDynamicTexture;
            this.texture = CreateTexture(game, key, width, height, useDynamicTexture);
            this.canvas = (useDynamicTexture) ? undefined : this.texture.getCanvas();
            this.context = (useDynamicTexture) ? undefined : this.texture.getContext();
            this.bitmapFontCache = game.cache.bitmapFont;

            if (fillColor !== undefined) {
                if (useDynamicTexture) {
                    this.texture.fill(fillColor).render();

                } else {
                    var context = this.context;
                    context.fillStyle = fillColor;
                    context.fillRect(0, 0, this.canvas.width, this.canvas.height);
                }
            }

            this.key = key;
            this.width = width;
            this.height = height;
            this.columns = columns;
            this.rows = rows;
            this.totalCount = this.columns * this.rows;
            this.fillColor = fillColor;

            this.frameNames = Array(this.totalCount);
            for (var i = 0, cnt = this.frameNames.length; i < cnt; i++) {
                this.frameNames[i] = undefined;
            }

            this.dirty = false;
        }

        destroy() {
            this.scene = undefined;
            this.texture = undefined;
            this.canvas = undefined;
            this.context = undefined;
            this.frameNames = undefined;
            this.bitmapFontCache = undefined;
        }

        getFrameIndex(frameName) {
            return this.frameNames.indexOf(frameName);
        }

        contains(frameName) {
            return this.getFrameIndex(frameName) !== -1;
        }

        addFrameName(index, frameName) {
            this.frameNames[index] = frameName;
            return this;
        }

        get isFull() {
            return this.getFrameIndex(undefined) === -1;
        }

        getTopLeftPosition(frameIndex, out) {
            if (out === undefined) {
                out = {};
            }

            var columnIndex = frameIndex % this.columns;
            var rowIndex = Math.floor(frameIndex / this.columns);
            out.x = columnIndex * (this.cellWidth + (this.cellPadding * 2));
            out.y = rowIndex * (this.cellHeight + (this.cellPadding * 2));
            return out;
        }

        updateTexture() {
            if (this.useDynamicTexture) {
                this.texture.render();
            } else {
                this.texture.refresh();
            }

            this.dirty = false;

            return this;
        }

    }

    Object.assign(
        FrameManager.prototype,
        methods
    );

    var GenerateEdges = function (columns, rows, callbacks) {

        var getRightEdgeCallback = (callbacks) ? callbacks.getRightEdge : undefined;
        var getBottomEdgeCallback = (callbacks) ? callbacks.getBottomEdge : undefined;

        if (!getRightEdgeCallback) {
            getRightEdgeCallback = DefaultGetEdgeCallback;
        }
        if (!getBottomEdgeCallback) {
            getBottomEdgeCallback = DefaultGetEdgeCallback;
        }

        var edges = [];
        for (var c = 0; c < columns; c++) {
            edges.push(new Array(rows));
        }

        var lastColumnIndex = columns - 1;
        var lastRowIndex = rows - 1;
        var left, right, top, bottom;
        var neighborEdge;
        for (var r = 0; r < rows; r++) {
            for (var c = 0; c < columns; c++) {
                // left
                if (c === 0) {
                    left = 0;
                } else {
                    neighborEdge = edges[c - 1][r].right;
                    left = OppositeEdgeMap[neighborEdge] || 0;
                }

                // top
                if (r === 0) {
                    top = 0;
                } else {
                    neighborEdge = edges[c][r - 1].bottom;
                    top = OppositeEdgeMap[neighborEdge] || 0;
                }

                // right
                if (c === lastColumnIndex) {
                    right = 0;
                } else {
                    right = getRightEdgeCallback(c, r);
                }

                // bottom
                if (r === lastRowIndex) {
                    bottom = 0;
                } else {
                    bottom = getBottomEdgeCallback(c, r);
                }

                edges[c][r] = {
                    left,
                    right,
                    top,
                    bottom
                };
            }
        }

        return edges;
    };

    var DefaultGetEdgeCallback = function (c, r) {
        return (Math.random() > 0.5) ? 2 : 1;
    };

    var OppositeEdgeMap = {
        1: 2,
        2: 1
    };

    const DegToRad = phaser.Math.DegToRad;
    const RAD0 = DegToRad(0);
    const RAD90 = DegToRad(90);
    const RAD180 = DegToRad(180);
    const RAD270 = DegToRad(270);
    const RAD360 = DegToRad(360);

    var DefaultDrawShapeCallback = function (
        // graphics for dynamic texture
        // context for canvas texture
        graphics,

        width, height,
        edgeWidth, edgeHeight,
        edgeMode
    ) {

        var centerX = width / 2, centerY = height / 2;
        var leftX = edgeWidth,
            rightX = width - edgeWidth,
            topY = edgeHeight,
            bottomY = height - edgeHeight;
        var hasEdgeWidth = edgeWidth > 0,
            hasEdgeHeight = edgeHeight > 0;
        var topEdgeMode = (hasEdgeHeight) ? edgeMode.top : 0;
        var bottomEdgeMode = (hasEdgeHeight) ? edgeMode.bottom : 0;
        var rightEdgeMode = (hasEdgeWidth) ? edgeMode.right : 0;
        var leftEdgeMode = (hasEdgeWidth) ? edgeMode.left : 0;

        graphics.clear();

        graphics.beginPath();

        graphics.moveTo(leftX, topY);

        switch (topEdgeMode) {
            case 1:
                graphics.lineTo(centerX - edgeHeight - 1, topY);
                graphics.arc(centerX, topY, edgeHeight + 1, RAD180, RAD360, false);
                break;
            case 2:
                graphics.lineTo(centerX - edgeHeight + 1, topY);
                graphics.arc(centerX, topY, edgeHeight - 1, RAD180, RAD360, true);
                break;
        }
        graphics.lineTo(rightX, topY);

        switch (rightEdgeMode) {
            case 1:
                graphics.arc(rightX, centerY, edgeWidth + 1, RAD270, RAD90, false);
                break;
            case 2:
                graphics.arc(rightX, centerY, edgeWidth - 1, RAD270, RAD90, true);
                break;
        }
        graphics.lineTo(rightX, bottomY);

        switch (bottomEdgeMode) {
            case 1:
                graphics.arc(centerX, bottomY, edgeHeight + 1, RAD0, RAD180, false);
                break;
            case 2:
                graphics.arc(centerX, bottomY, edgeHeight - 1, RAD0, RAD180, true);
                break;
        }
        graphics.lineTo(leftX, bottomY);

        switch (leftEdgeMode) {
            case 1:
                graphics.arc(leftX, centerY, edgeWidth + 1, RAD90, RAD270, false);
                break;
            case 2:
                graphics.arc(leftX, centerY, edgeWidth - 1, RAD90, RAD270, true);
                break;
        }
        graphics.lineTo(leftX, topY);

        graphics.closePath();

        graphics.fillPath();
    };

    var JigsawPieceBase = function (GOClass) {
        class BassClass extends (GOClass) {

            init(config) {

                this.setBaseKey(config.key);
                this.setDrawShapeCallback(config.drawShapeCallback);

                var edgeWidth = config.edgeWidth;
                if (edgeWidth === undefined) {
                    edgeWidth = Math.floor(config.width / 7);
                }
                this.edgeWidth = edgeWidth;

                var edgeHeight = config.edgeHeight;
                if (edgeHeight === undefined) {
                    edgeHeight = Math.floor(config.height / 7);
                }
                this.edgeHeight = edgeHeight;

                return this;
            }

            setBaseKey(key) {
                this.sourceKey = key;
                return this;
            }

            setDrawShapeCallback(callback) {
                this.drawShapeCallback = callback;
                return this;
            }

            // Override
            drawPiece({
                scrollX, scrollY,
                edgeMode,
            }) {

            }
        }

        return BassClass;
    };

    var ConvertEdgeMode = function (edgeMode) {
        if (typeof (edgeMode) === 'string') {
            edgeMode = edgeMode.split('').map(function (x) { return parseInt(x) });
            edgeMode = {
                right: edgeMode[0],
                bottom: edgeMode[1],
                left: edgeMode[2],
                top: edgeMode[3]
            };
        }

        return edgeMode;
    };

    var GetSceneObject = function (object) {
        if ((object == null) || (typeof (object) !== 'object')) {
            return null;
        } else if (IsSceneObject(object)) { // object = scene
            return object;
        } else if (object.scene && IsSceneObject(object.scene)) { // object = game object
            return object.scene;
        } else if (object.parent && object.parent.scene && IsSceneObject(object.parent.scene)) { // parent = bob object
            return object.parent.scene;
        } else {
            return null;
        }
    };

    var GetRenderer = function (scene) {
        scene = GetSceneObject(scene);
        if (!scene) {
            return null;
        }

        return scene.sys.renderer;
    };

    var IsWebGLRenderMode = function (scene) {
        var renderer = GetRenderer(scene);
        if (!renderer) {
            return false;
        }

        return !!renderer.gl;
    };

    const MaskController = phaser.Filters.Mask;

    var SetMask = function (gameObject, maskGameObject, invert, maskType) {
        if (IsWebGLRenderMode(gameObject)) {
            // WEBGL mask
            // maskType = undefined('shared'), 'local', or 'world'
            if (maskType === undefined) {
                maskType = 'shared';
            }
            maskGameObject._maskType = maskType;

            switch (maskType) {
                case 'local':
                case 'world':
                    WebGLSetPrivateMask(gameObject, maskGameObject, invert, maskType);
                    break;

                default: // shared
                    WebGLSetSharedMask(gameObject, maskGameObject, invert);
                    break;
            }

            /*
            gameObject.mask
            maskGameObject._maskType
            */

        } else {
            // CANVAS mask
            CanvasSetMask(gameObject, maskGameObject);
        }

    };

    var SyncMaskFilter = function (maskGameObject, maskObject, maskType) {
        if (maskGameObject._syncMaskFilter) {
            // Set scaleFactor and viewTransform in maskGameObject._syncMaskFilter()
            maskGameObject._syncMaskFilter(maskObject, maskType);
        }
    };

    var WarnInvalidMaskFilterUsage = function (message) {
        if ((typeof console !== 'undefined') && console.warn) {
            console.warn(message);
        }
    };

    var AssignMaskObject = function (maskGameObject, maskObject, maskObjectType, maskTarget, maskType) {
        /*
        maskObjectType:

        - 'shared'：WebGL shared mask filter
        - 'local'：WebGL private internal/local mask filter
        - 'world'：WebGL private external/world mask filter
        - 'canvas'：Canvas GeometryMask

        maskType: undefined('shared'), 'local', or 'world'
        */
         
        maskGameObject._maskObject = maskObject;
        maskGameObject._maskObjectType = maskObjectType;
        maskGameObject._maskTarget = maskTarget;

        if (maskObject) {
            maskObject._maskType = maskType;
        }
    };

    var ClearAssignedMaskObject = function (maskGameObject, maskObject) {
        if (maskGameObject._maskObject !== maskObject) {
            return;
        }

        maskGameObject._maskObject = undefined;
        maskGameObject._maskObjectType = undefined;
        maskGameObject._maskTarget = undefined;
    };

    var WebGLSetSharedMask = function (gameObject, maskGameObject, invert) {
        // Share this mask filter controller for all mask target game objects
        var maskObject = maskGameObject._maskObject;
        if (!maskObject) {
            maskObject = new MaskController(maskGameObject.scene.cameras.main, maskGameObject, invert);
            maskObject.ignoreDestroy = true;
            AssignMaskObject(maskGameObject, maskObject, 'shared', undefined, maskGameObject._maskType);
            SyncMaskFilter(maskGameObject, maskObject, maskGameObject._maskType);
            // Destroy mask object when mask source game object is destroyed
            maskGameObject.once('destroy', function () {
                maskObject.destroy();
                ClearAssignedMaskObject(maskGameObject, maskObject);
            });

        } else {
            if (maskGameObject._maskObjectType !== 'shared') {
                WarnInvalidMaskFilterUsage('MaskMethods: this mask game object is already used by a private mask filter.');
                return;
            }

            if ((invert !== undefined) && (maskObject.invert !== undefined)) {
                maskObject.invert = invert;
            }
            AssignMaskObject(maskGameObject, maskObject, 'shared', undefined, maskGameObject._maskType);
            SyncMaskFilter(maskGameObject, maskObject, maskGameObject._maskType);

        }

        if (gameObject.mask === maskObject) {
            // The same mask object
            return;
        }

        if (!gameObject.filters) {
            if (!gameObject.enableFilters) {
                return;
            }

            gameObject.enableFilters();
        }

        var filterList = gameObject.filters.external;
        var list = filterList.list;

        if (gameObject.mask) {
            // gameObject.mask !== maskObject
            // Replace current mask controller
            var index = list.indexOf(gameObject.mask);
            list[index] = maskObject;
        } else {
            // Append mask controller
            list.push(maskObject);
        }

        gameObject.mask = maskObject;
    };

    var WebGLSetPrivateMask = function (gameObject, maskGameObject, invert, maskType) {
        if (!gameObject.filters) {
            if (!gameObject.enableFilters) {
                return;
            }

            gameObject.enableFilters();
        }

        if (gameObject.mask) {
            ClearMask(gameObject);
        }

        var filtersList = (maskType === 'local') ? gameObject.filters.internal : gameObject.filters.external;
        if (maskGameObject._maskObject) {
            if (maskGameObject._maskObjectType === 'shared') {
                WarnInvalidMaskFilterUsage('MaskMethods: this mask game object is already used by a shared mask filter.');
                return;
            }

            if (maskGameObject._maskTarget !== gameObject) {
                WarnInvalidMaskFilterUsage('MaskMethods: a private mask filter can only be used by one target game object.');
                return;
            }
        }

        var maskObject = filtersList.addMask(maskGameObject, invert, undefined, maskType);
        AssignMaskObject(maskGameObject, maskObject, maskType, gameObject, maskType);
        SyncMaskFilter(maskGameObject, maskObject, maskType);
        gameObject.mask = maskObject;
    };

    var CanvasSetMask = function (gameObject, maskGameObject) {
        // Share this GeometryMask for all mask target game object
        var maskObject = maskGameObject._maskObject;
        if (!maskObject) {
            maskObject = maskGameObject.createGeometryMask();
            AssignMaskObject(maskGameObject, maskObject, 'canvas', undefined, undefined);
            // Destroy mask object when mask source game object is destroyed
            maskGameObject.once('destroy', function () {
                maskObject.destroy();
                ClearAssignedMaskObject(maskGameObject, maskObject);
            });
        }

        gameObject.mask = maskObject;
    };

    var ClearMask = function (gameObject) {
        if (!gameObject.mask) {
            return;
        }

        if (IsWebGLRenderMode(gameObject)) {
            var maskType = gameObject.mask._maskType || gameObject.mask.maskGameObject._maskType;
            switch (maskType) {
                case 'local':
                case 'world':
                    WebGLClearPrivateMask(gameObject, maskType);
                    break;
                default: // shared
                    WebglClearSharedMask(gameObject);
                    break;
            }

        } else {
            CanvasClearMask(gameObject);
        }

    };

    var WebglClearSharedMask = function (gameObject) {
        if (!gameObject.mask) {
            return;
        }
        gameObject.filters.external.remove(gameObject.mask, false);
        gameObject.mask = null;
    };

    var WebGLClearPrivateMask = function (gameObject, maskType) {
        if (!gameObject.mask) {
            return;
        }
        var maskObject = gameObject.mask;
        var maskGameObject = maskObject.maskGameObject;
        var filtersList = (maskType === 'local') ? gameObject.filters.internal : gameObject.filters.external;
        ClearAssignedMaskObject(maskGameObject, maskObject);
        filtersList.remove(maskObject, true);
        gameObject.mask = null;
    };

    var CanvasClearMask = function (gameObject) {
        gameObject.mask = null;
    };

    /* 
    Sample JigsawPiece, draw to FrameManager
    */

    const RenderTexture = phaser.GameObjects.RenderTexture;

    class JigsawPieceRenderTexurue extends JigsawPieceBase(RenderTexture) {
        constructor(scene, config) {
            if (!config.drawShapeCallback) {
                config.drawShapeCallback = DefaultDrawShapeCallback;
            }

            super(scene, 0, 0, config.width, config.height);

            this.init(config);

            var maskGraphics = scene.make.graphics({
                fillStyle: { color: 0xffffff, alpha: 1 },
                add: false
            });
            SetMask(this, maskGraphics, undefined, 'local');
            this.maskGraphics = maskGraphics;
        }

        destroy(fromScene) {
            //  This Game Object has already been destroyed
            if (!this.scene || this.ignoreDestroy) {
                return;
            }

            super.destroy(fromScene);

            this.maskGraphics.destroy();
            this.maskGraphics = undefined;
        }

        drawPiece({
            scrollX, scrollY,
            edgeMode,
        }) {
            // Convert string to plain object
            edgeMode = ConvertEdgeMode(edgeMode);

            this.clear();

            this.stamp(
                this.sourceKey, undefined,
                -scrollX, -scrollY,
                {
                    originX: 0, originY: 0,
                }
            );

            this.maskGraphics.clear();

            this.drawShapeCallback(
                this.maskGraphics,
                this.width, this.height,
                this.edgeWidth, this.edgeHeight,
                edgeMode
            );

            this.render();

            return this;
        }
    }

    var DrawCanvasPieceCallback = function (
        image,
        context,

        sx, sy,
        width, height,
        totalWidth, totalHeight,

        edgeWidth, edgeHeight,
        edgeMode,

        drawShapeCallback
    ) {

        edgeMode = ConvertEdgeMode(edgeMode);

        // Already translate to dx, dy

        // context.save();

        context.clearRect(0, 0, width, height);

        drawShapeCallback(
            context,
            width, height,
            edgeWidth, edgeHeight,
            edgeMode
        );

        context.clip();

        var dx = 0,
            dy = 0,
            dWidth = width,
            dHeight = height;
        if (sx < 0) {
            dx -= sx;
            dWidth += sx;
            sx = 0;
        }
        if (sy < 0) {
            dy -= sy;
            dHeight += sy;
            sy = 0;
        }

        if ((sx + dWidth) > totalWidth) {
            dWidth = totalWidth - sx;
        }
        if ((sy + dHeight) > totalHeight) {
            dHeight = totalHeight - sy;
        }

        context.drawImage(
            image,  // image
            sx, sy, dWidth, dHeight,
            dx, dy, dWidth, dHeight
        );

        // context.restore();
    };

    var NOOP = function () {
        //  NOOP
    };

    var DefaultGetFrameNameCallback = function (c, r) {
        return `${c},${r}`;
    };

    var GenerateFrames = function (scene, {
        sourceKey,
        destinationKey,
        columns, rows,
        framePadding = 1,
        edgeWidth, edgeHeight,
        edges,
        drawShapeCallback = DefaultDrawShapeCallback,
        useDynamicTexture = false,
        getFrameNameCallback = DefaultGetFrameNameCallback
    }) {

        var textureManager = scene.sys.textures;
        var sourceFrame = textureManager.getFrame(sourceKey, '__BASE');
        var sourceFrameWidth = sourceFrame.cutWidth,
            sourceFrameHeight = sourceFrame.height;

        if (edgeWidth === undefined) {
            edgeWidth = Math.floor((sourceFrameWidth / columns) / 7);
        }
        if (edgeHeight === undefined) {
            edgeHeight = Math.floor((sourceFrameHeight / rows) / 7);
        }

        if (Array.isArray(edges)) ; else {
            edges = GenerateEdges(columns, rows, edges);
        }

        if (destinationKey === undefined) {
            destinationKey = `${sourceKey}_pieces`;
        }

        if (textureManager.exists(destinationKey)) {
            textureManager.remove(destinationKey);
        }

        var frameWidth = (sourceFrameWidth / columns) + (2 * edgeWidth);
        var frameHeight = (sourceFrameHeight / rows) + (2 * edgeHeight);

        frameWidth = Math.ceil(frameWidth);
        frameHeight = Math.ceil(frameHeight);

        var frameManager = new FrameManager(scene, {
            key: destinationKey,
            cellWidth: frameWidth,
            cellHeight: frameHeight,
            cellPadding: framePadding,
            columns: columns,
            rows: rows,
            useDynamicTexture: useDynamicTexture,
            fillColor: 0x888888,
        });

        var sample, sourceImage;

        if (useDynamicTexture) {
            // Use dynamic-texture
            sample = new JigsawPieceRenderTexurue(scene, {
                width: frameWidth, height: frameHeight,
                edgeWidth: edgeWidth, edgeHeight: edgeHeight,
                key: sourceKey,
                drawShapeCallback
            });
        } else {
            // Use canvas-texture
            sourceImage = sourceFrame.source.image;
            // Align interface of canvas-context with graphics
            frameManager.context.clear = NOOP;
            frameManager.context.fillPath = NOOP;
        }

        var startX = -edgeWidth,
            startY = -edgeHeight;
        var scrollX = startX,
            scrollY = startY;
        var frameName, edgeMode;
        for (var r = 0; r < rows; r++) {
            for (var c = 0; c < columns; c++) {
                frameName = getFrameNameCallback(c, r);
                edgeMode = edges[c][r];

                if (useDynamicTexture) {
                    // Use dynamic-texture
                    sample.drawPiece({ scrollX, scrollY, edgeMode });
                    frameManager.paste(frameName, sample);

                } else {
                    // Use canvas-texture
                    frameManager.draw(frameName, function (canvas, context, frameSize) {
                        DrawCanvasPieceCallback(
                            sourceImage,
                            context,

                            scrollX, scrollY,
                            frameWidth, frameHeight,
                            sourceFrameWidth, sourceFrameHeight,

                            edgeWidth, edgeHeight,
                            edgeMode,

                            drawShapeCallback
                        );
                    });
                }

                scrollX += frameWidth - (edgeWidth * 2);
            }

            scrollX = startX;
            scrollY += frameHeight - (edgeHeight * 2);
        }

        frameManager.updateTexture();

        if (useDynamicTexture) {
            // Use dynamic-texture
            sample.destroy();
        } else {
            // Use canvas-texture
            sourceImage = null;
            delete frameManager.context.clear;
            delete frameManager.context.fillPath;
        }

        frameManager.destroy();

        return {
            sourceKey,
            destinationKey,
            columns, rows,

            sourceFrameWidth, sourceFrameHeight,
            frameWidth, frameHeight,
            edgeWidth, edgeHeight,
            getFrameNameCallback,
        }
    };

    const DefaultImageClass = phaser.GameObjects.Image;
    const RotateAround = phaser.Math.RotateAround;

    var CreatePieces = function (gameObject, {
        piecesKey,
        columns, rows,
        edgeWidth, edgeHeight,
        drawShapeCallback,
        edges,
        useDynamicTexture = false,

        createImageCallback,
        ImageClass = DefaultImageClass,
        objectPool,
        add = true,
        align = add,

        originX = 0.5,
        originY = 0.5,
    }) {

        var scene = gameObject.scene;

        var sourceKey = gameObject.texture.key;
        var topLeft = gameObject.getTopLeft();
        var topLeftX = topLeft.x;
        var topLeftY = topLeft.y;
        var scaleX = gameObject.scaleX;
        var scaleY = gameObject.scaleY;
        var rotation = gameObject.rotation;

        var result = GenerateFrames(scene, {
            sourceKey,
            destinationKey: piecesKey,
            columns, rows,
            edgeWidth, edgeHeight,
            edges,
            drawShapeCallback,
            useDynamicTexture,
        });

        piecesKey = result.destinationKey;
        var getFrameNameCallback = result.getFrameNameCallback;
        var frameWidth = result.frameWidth,
            frameHeight = result.frameHeight;
        var pieceWidth = (frameWidth - (edgeWidth * 2)) * scaleX,
            pieceHeight = (frameHeight - (edgeHeight * 2)) * scaleY;
        var pieceDisplayOriginX = originX * frameWidth * scaleX,
            pieceDisplayOriginY = originY * frameHeight * scaleY;

        if (!createImageCallback) {
            createImageCallback = function (scene, key, frame) {
                return new ImageClass(scene, 0, 0, key, frame);
            };
        }

        var pieceGameObjects = [];

        topLeftX -= edgeWidth;
        topLeftY -= edgeHeight;
        var pieceTopLeftX = topLeftX,
            pieceTopLeftY = topLeftY;
        for (var r = 0; r < rows; r++) {
            for (var c = 0; c < columns; c++) {
                var pieceGameObject;
                var frameName = getFrameNameCallback(c, r);

                if (objectPool && (objectPool.length > 0)) {
                    pieceGameObject = (objectPool.pop()).setTexture(piecesKey, frameName);
                } else {
                    pieceGameObject = createImageCallback(scene, piecesKey, frameName);
                }

                if (add) {
                    scene.add.existing(pieceGameObject);
                }

                if (align) {
                    var pieceX = pieceTopLeftX + pieceDisplayOriginX;
                    var pieceY = pieceTopLeftY + pieceDisplayOriginY;
                    pieceGameObject
                        .setOrigin(originX, originY)
                        .setPosition(pieceX, pieceY)
                        .setScale(scaleX, scaleY)
                        .setRotation(rotation);
                    RotateAround(pieceGameObject, topLeftX, topLeftY, rotation);
                }

                pieceTopLeftX += pieceWidth;

                pieceGameObjects.push(pieceGameObject);
            }

            pieceTopLeftX = topLeftX;
            pieceTopLeftY += pieceHeight;

        }

        return pieceGameObjects;
    };

    class CutJigsawImagePlugin extends phaser.Plugins.BasePlugin {

        constructor(pluginManager) {
            super(pluginManager);
        }

        start() {
            var eventEmitter = this.game.events;
            eventEmitter.on('destroy', this.destroy, this);
        }

        gridCut(gameObject, config) {
            return CreatePieces(gameObject, config);
        }
    }

    return CutJigsawImagePlugin;

}));
