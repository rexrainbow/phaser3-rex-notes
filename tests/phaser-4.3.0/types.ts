import 'phaser';
import BBCodeText from '../../plugins/gameobjects/tagtext/bbcodetext/BBCodeText';
import TagText from '../../plugins/gameobjects/tagtext/tagtext/TagText';
import RoundRectangle from '../../plugins/gameobjects/shape/roundrectangle/RoundRectangle';

declare const scene: Phaser.Scene;
const bbcode = new BBCodeText(scene, 0, 0, 'text', { padding: 8 });
bbcode.setStyle({ padding: 0, lineSpacing: 3, letterSpacing: 1 });
const tag = new TagText(scene, 0, 0, 'text', { padding: { left: 4, right: 8 } });
tag.setStyle({ padding: 4 });
new RoundRectangle(scene).setMiterLimit(1).setLineJoin('round').setHardEdges();
