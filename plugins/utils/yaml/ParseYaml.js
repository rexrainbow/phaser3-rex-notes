import { load as LoadYaml } from 'js-yaml';

var ParseYaml = function (ymlString) {
    var doc;
    try {
        doc = LoadYaml(ymlString);
    } catch (e) {
        console.log(e);
    }
    return doc;
}

export default ParseYaml;
