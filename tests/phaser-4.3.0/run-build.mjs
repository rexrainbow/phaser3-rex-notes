import assert from 'node:assert/strict';
import { rollup } from 'rollup';
import configurations from '../../rollup.config.mjs';

const entries = new Set([
    './plugins/roundrectangle-plugin.js', './plugins/quadshape-plugin.js',
    './plugins/lineshape-plugin.js', './plugins/customshapes-plugin.js',
    './plugins/circularprogress-plugin.js', './plugins/lineprogress-plugin.js',
    './plugins/roundrectangleprogress-plugin.js', './plugins/customprogress-plugin.js',
    './plugins/checkbox-plugin.js', './plugins/toggleswitch-plugin.js',
    './plugins/triangle-plugin.js', './plugins/framemanager-plugin.js',
    './plugins/bbcodetext-plugin.js', './plugins/tagtext-plugin.js',
    './plugins/mesh-plugin.js', './plugins/shatterimage-plugin.js',
    './plugins/yamlloader-plugin.js', './plugins/awaitloader-plugin.js',
    './plugins/webfontloader-plugin.js',
    './templates/ui/roundrectangle/RoundRectangle.js',
    './templates/ui/customshapes/CustomShapes.js'
]);
let count = 0;
for (const configuration of configurations) {
    if (!entries.has(configuration.input) || configuration.output.format !== 'es') {
        continue;
    }
    const { output, ...input } = configuration;
    const bundle = await rollup(input);
    try {
        const generated = await bundle.generate(output);
        assert.ok(generated.output.some(chunk => chunk.type === 'chunk' && chunk.imports.includes('phaser')),
            `${configuration.input} must externalize Phaser`);
        console.log(`PASS ${configuration.input}`);
        count++;
    } finally {
        await bundle.close();
    }
}
assert.equal(count, entries.size, 'Every selected entry was built');
console.log(`${count} affected plugin/template builds passed; no dist files written.`);
