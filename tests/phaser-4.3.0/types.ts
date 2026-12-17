import 'phaser';
import BBCodeText from '../../plugins/gameobjects/tagtext/bbcodetext/BBCodeText';
import TagText from '../../plugins/gameobjects/tagtext/tagtext/TagText';
import RoundRectangle from '../../plugins/gameobjects/shape/roundrectangle/RoundRectangle';
import QuadShape from '../../plugins/gameobjects/shape/quad/Quad';
import CustomShapes from '../../plugins/gameobjects/shape/customshapes/CustomShapes';

declare const scene: Phaser.Scene;
const bbcode = new BBCodeText(scene, 0, 0, 'text', { padding: 8 });
bbcode.setStyle({ padding: 0, lineSpacing: 3, letterSpacing: 1 });
const tag = new TagText(scene, 0, 0, 'text', { padding: { left: 4, right: 8 } });
tag.setStyle({ padding: 4 });
new RoundRectangle(scene).setMiterLimit(1).setLineJoin('round').setHardEdges();

declare const quad: QuadShape;
declare const compound: CustomShapes;
const stops: Array<number | Phaser.Types.GameObjects.Graphics.GradientStop> = [
    0xff0000, { color: 0x0000ff, alpha: 0.5, offset: 1 }
];
for (const shape of [new RoundRectangle(scene), quad, compound]) {
    shape.setFillLinearGradient(0, 0, 100, 0, stops)
        .setFillRadialGradient(50, 50, 0, 100, stops)
        .setStrokeLinearGradient(4, 0, 0, 100, 0, stops)
        .setStrokeRadialGradient(4, 50, 50, 0, 100, stops);
}
compound.setFillStyle().setStrokeStyle();
