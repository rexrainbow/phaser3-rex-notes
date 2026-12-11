(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory(require('phaser')) :
    typeof define === 'function' && define.amd ? define(['phaser'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.rexymlachievementsplugin = factory(global.Phaser));
})(this, (function (phaser) { 'use strict';

    var Clear = function (obj) {
        if ((typeof (obj) !== 'object') || (obj === null)) {
            return obj;
        }

        if (Array.isArray(obj)) {
            obj.length = 0;
        } else {
            for (var key in obj) {
                delete obj[key];
            }
        }

        return obj;
    };

    let Achievements$1 = class Achievements {
        constructor() {
            this.achievements = {};
            this.obtainedStates = {};
        }

        clear() {
            Clear(this.achievements);
            Clear(this.obtainedStates);

            return this;
        }

        add(levelName, achievementName, callback) {
            if (!this.achievements.hasOwnProperty(levelName)) {
                this.achievements[levelName] = [];
            }

            this.achievements[levelName].push({
                name: achievementName,
                function: callback
            });

            return this;
        }

        getAchievements(levelName) {
            return this.achievements[levelName];
        }

        getObtainedState(levelName, achievementName) {
            if (levelName === undefined) {
                return this.obtainedStates;
            }

            if (!this.obtainedStates.hasOwnProperty(levelName)) {
                this.obtainedStates[levelName] = {};
            }
            var obtainedStates = this.obtainedStates[levelName];

            if (achievementName === undefined) {
                return obtainedStates;
            }

            if (!obtainedStates.hasOwnProperty(achievementName)) {
                obtainedStates[achievementName] = {
                    wasObtained: false,
                    justObtained: false
                };
            }
            return obtainedStates[achievementName];
        }

        runTest(levelName, context) {
            var achievements = this.getAchievements(levelName);
            if (achievements === undefined) {
                return this;
            }

            var obtainedState;
            for (var i = 0, cnt = achievements.length; i < cnt; i++) {
                obtainedState = this.getObtainedState(levelName, achievements[i].name);
                obtainedState.justObtained = false;
                if (obtainedState.wasObtained) {
                    continue;
                }

                if (!achievements[i].function(context)) {
                    continue;
                }

                obtainedState.justObtained = true;
                obtainedState.wasObtained = true;
            }

            return this;
        }

        getTestResults(levelName, context) {
            this.runTest(levelName, context);
            return this.getObtainedState(levelName);
        }

        forEachObtainedState(levelName, callback, scope) {
            var achievements = this.getAchievements(levelName);
            if (achievements === undefined) {
                return this;
            }
            var achievementName, obtainedState;
            for (var i = 0, cnt = achievements.length; i < cnt; i++) {
                achievementName = achievements[i].name;
                obtainedState = this.getObtainedState(levelName, achievementName);
                if (scope) {
                    callback.call(scope, levelName, achievementName, obtainedState);
                } else {
                    callback(levelName, achievementName, obtainedState);
                }
            }

            return this;
        }

        getLevelNames(out) {
            if (out === undefined) {
                out = [];
            }
            for (var levelName in this.achievements) {
                out.push(levelName);
            }
            return out;
        }

        getAchievementNames(levelName, out) {
            if (out === undefined) {
                out = [];
            }
            var achievements = this.getAchievements(levelName);
            if (!achievements) {
                return out;
            }
            for (var i = 0, cnt = achievements.length; i < cnt; i++) {
                out.push(achievements[i].name);
            }
            return out;
        }

        loadObtainedStates(states) {
            this.obtainedStates = states;
            return this;
        }

        getObtainedStates() {
            return this.obtainedStates;
        }

        setObtainedState(levelName, achievementName, value) {
            if (value === undefined) {
                value = true;
            }
            var obtainedState = this.getObtainedState(levelName, achievementName);
            obtainedState.wasObtained = value;
            obtainedState.justObtained = value;
            return this;
        }

        clearObtainedState(levelName, achievementName) {
            this.setObtainedState(levelName, achievementName, false);
            return this;
        }
    };

    /*! js-yaml 5.2.2 https://github.com/nodeca/js-yaml @license MIT */
    //#region src/tag.ts
    var NOT_RESOLVED = Symbol("NOT_RESOLVED");
    var MERGE_KEY = Symbol("MERGE_KEY");
    function defineScalarTag(tagName, options) {
    	return {
    		tagName,
    		nodeKind: "scalar",
    		implicit: options.implicit ?? false,
    		matchByTagPrefix: options.matchByTagPrefix ?? false,
    		implicitFirstChars: options.implicitFirstChars ?? null,
    		resolve: options.resolve,
    		identify: options.identify ?? null,
    		represent: options.represent ?? ((data) => String(data)),
    		representTagName: options.representTagName ?? null
    	};
    }
    function defineSequenceTag(tagName, options) {
    	const carrierIsResult = options.finalize === void 0;
    	return {
    		tagName,
    		nodeKind: "sequence",
    		implicit: false,
    		matchByTagPrefix: options.matchByTagPrefix ?? false,
    		create: options.create,
    		addItem: options.addItem,
    		finalize: options.finalize ?? ((carrier) => carrier),
    		carrierIsResult,
    		identify: options.identify ?? null,
    		represent: options.represent ?? ((data) => data),
    		representTagName: options.representTagName ?? null
    	};
    }
    function defineMappingTag(tagName, options) {
    	const carrierIsResult = options.finalize === void 0;
    	return {
    		tagName,
    		nodeKind: "mapping",
    		implicit: false,
    		matchByTagPrefix: options.matchByTagPrefix ?? false,
    		create: options.create,
    		addPair: options.addPair,
    		has: options.has,
    		keys: options.keys,
    		get: options.get,
    		finalize: options.finalize ?? ((carrier) => carrier),
    		carrierIsResult,
    		identify: options.identify ?? null,
    		represent: options.represent ?? ((data) => data),
    		representTagName: options.representTagName ?? null
    	};
    }
    //#endregion
    //#region src/tag/scalar/str.ts
    var strTag = defineScalarTag("tag:yaml.org,2002:str", {
    	resolve: (source) => source,
    	identify: (data) => typeof data === "string"
    });
    //#endregion
    //#region src/tag/scalar/null_core.ts
    var NULL_VALUES$1 = [
    	"",
    	"~",
    	"null",
    	"Null",
    	"NULL"
    ];
    var nullCoreTag = defineScalarTag("tag:yaml.org,2002:null", {
    	implicit: true,
    	implicitFirstChars: [
    		"",
    		"~",
    		"n",
    		"N"
    	],
    	resolve: (source) => {
    		if (NULL_VALUES$1.indexOf(source) !== -1) return null;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => object === null,
    	represent: () => "null"
    });
    //#endregion
    //#region src/tag/scalar/null_json.ts
    var nullJsonTag = defineScalarTag("tag:yaml.org,2002:null", {
    	implicit: true,
    	implicitFirstChars: ["n"],
    	resolve: (source, isExplicit) => {
    		if (source === "null" || isExplicit && source === "") return null;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => object === null,
    	represent: () => "null"
    });
    //#endregion
    //#region src/tag/scalar/null_yaml11.ts
    var NULL_VALUES = [
    	"",
    	"~",
    	"null",
    	"Null",
    	"NULL"
    ];
    var nullYaml11Tag = defineScalarTag("tag:yaml.org,2002:null", {
    	implicit: true,
    	implicitFirstChars: [
    		"",
    		"~",
    		"n",
    		"N"
    	],
    	resolve: (source) => {
    		if (NULL_VALUES.indexOf(source) !== -1) return null;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => object === null,
    	represent: () => "null"
    });
    //#endregion
    //#region src/tag/scalar/bool_core.ts
    var TRUE_VALUES$2 = [
    	"true",
    	"True",
    	"TRUE"
    ];
    var FALSE_VALUES$2 = [
    	"false",
    	"False",
    	"FALSE"
    ];
    var boolCoreTag = defineScalarTag("tag:yaml.org,2002:bool", {
    	implicit: true,
    	implicitFirstChars: [
    		"t",
    		"T",
    		"f",
    		"F"
    	],
    	resolve: (source) => {
    		if (TRUE_VALUES$2.indexOf(source) !== -1) return true;
    		if (FALSE_VALUES$2.indexOf(source) !== -1) return false;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    	represent: (object) => object ? "true" : "false"
    });
    //#endregion
    //#region src/tag/scalar/bool_json.ts
    var TRUE_VALUES$1 = ["true"];
    var FALSE_VALUES$1 = ["false"];
    var boolJsonTag = defineScalarTag("tag:yaml.org,2002:bool", {
    	implicit: true,
    	implicitFirstChars: ["t", "f"],
    	resolve: (source) => {
    		if (TRUE_VALUES$1.indexOf(source) !== -1) return true;
    		if (FALSE_VALUES$1.indexOf(source) !== -1) return false;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    	represent: (object) => object ? "true" : "false"
    });
    //#endregion
    //#region src/tag/scalar/bool_yaml11.ts
    var TRUE_VALUES = [
    	"true",
    	"True",
    	"TRUE",
    	"y",
    	"Y",
    	"yes",
    	"Yes",
    	"YES",
    	"on",
    	"On",
    	"ON"
    ];
    var FALSE_VALUES = [
    	"false",
    	"False",
    	"FALSE",
    	"n",
    	"N",
    	"no",
    	"No",
    	"NO",
    	"off",
    	"Off",
    	"OFF"
    ];
    var boolYaml11Tag = defineScalarTag("tag:yaml.org,2002:bool", {
    	implicit: true,
    	implicitFirstChars: [
    		"y",
    		"Y",
    		"n",
    		"N",
    		"t",
    		"T",
    		"f",
    		"F",
    		"o",
    		"O"
    	],
    	resolve: (source) => {
    		if (TRUE_VALUES.indexOf(source) !== -1) return true;
    		if (FALSE_VALUES.indexOf(source) !== -1) return false;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    	represent: (object) => object ? "true" : "false"
    });
    //#endregion
    //#region src/tag/scalar/int_core.ts
    var YAML_INTEGER_IMPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
    var YAML_INTEGER_EXPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
    function parseYamlInteger$2(source) {
    	let value = source;
    	let sign = 1;
    	if (value[0] === "-" || value[0] === "+") {
    		if (value[0] === "-") sign = -1;
    		value = value.slice(1);
    	}
    	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    	if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
    	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    	return sign * parseInt(value, 10);
    }
    function resolveYamlInteger$2(source, isExplicit) {
    	if (isExplicit) {
    		if (!YAML_INTEGER_EXPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
    	} else if (!YAML_INTEGER_IMPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
    	const result = parseYamlInteger$2(source);
    	return Number.isFinite(result) ? result : NOT_RESOLVED;
    }
    var intCoreTag = defineScalarTag("tag:yaml.org,2002:int", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		..."0123456789"
    	],
    	resolve: resolveYamlInteger$2,
    	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    	represent: (object) => object.toString(10)
    });
    //#endregion
    //#region src/tag/scalar/int_json.ts
    var YAML_INTEGER_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)$");
    var YAML_INTEGER_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
    function parseYamlInteger$1(source) {
    	let value = source;
    	let sign = 1;
    	if (value[0] === "-" || value[0] === "+") {
    		if (value[0] === "-") sign = -1;
    		value = value.slice(1);
    	}
    	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    	if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
    	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    	return sign * parseInt(value, 10);
    }
    function resolveYamlInteger$1(source, isExplicit) {
    	if (isExplicit) {
    		if (!YAML_INTEGER_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    	} else if (!YAML_INTEGER_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    	const result = parseYamlInteger$1(source);
    	return Number.isFinite(result) ? result : NOT_RESOLVED;
    }
    var intJsonTag = defineScalarTag("tag:yaml.org,2002:int", {
    	implicit: true,
    	implicitFirstChars: ["-", ..."0123456789"],
    	resolve: resolveYamlInteger$1,
    	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    	represent: (object) => object.toString(10)
    });
    //#endregion
    //#region src/tag/scalar/int_yaml11.ts
    var YAML_INTEGER_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
    function parseYamlInteger(source) {
    	let value = source.replace(/_/g, "");
    	let sign = 1;
    	if (value[0] === "-" || value[0] === "+") {
    		if (value[0] === "-") sign = -1;
    		value = value.slice(1);
    	}
    	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    	if (value.includes(":")) {
    		let result = 0;
    		for (const part of value.split(":")) result = result * 60 + Number(part);
    		return sign * result;
    	}
    	if (value !== "0" && value[0] === "0") return sign * parseInt(value, 8);
    	return sign * parseInt(value, 10);
    }
    function resolveYamlInteger(source) {
    	if (!YAML_INTEGER_PATTERN.test(source)) return NOT_RESOLVED;
    	const result = parseYamlInteger(source);
    	return Number.isFinite(result) ? result : NOT_RESOLVED;
    }
    var intYaml11Tag = defineScalarTag("tag:yaml.org,2002:int", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		..."0123456789"
    	],
    	resolve: resolveYamlInteger,
    	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    	represent: (object) => object.toString(10)
    });
    //#endregion
    //#region src/tag/scalar/float_core.ts
    var YAML_FLOAT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    var YAML_FLOAT_SPECIAL_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    function resolveYamlFloat$2(source) {
    	if (!YAML_FLOAT_PATTERN$1.test(source)) return NOT_RESOLVED;
    	let value = source.toLowerCase();
    	const sign = value[0] === "-" ? -1 : 1;
    	if ("+-".includes(value[0])) value = value.slice(1);
    	if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    	if (value === ".nan") return NaN;
    	const result = sign * parseFloat(value);
    	if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN$1.test(source)) return result;
    	return NOT_RESOLVED;
    }
    function representYamlFloat$2(object) {
    	if (isNaN(object)) return ".nan";
    	if (object === Number.POSITIVE_INFINITY) return ".inf";
    	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    	if (Object.is(object, -0)) return "-0.0";
    	const result = object.toString(10);
    	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
    }
    var floatCoreTag = defineScalarTag("tag:yaml.org,2002:float", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		".",
    		..."0123456789"
    	],
    	resolve: resolveYamlFloat$2,
    	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    	represent: representYamlFloat$2
    });
    //#endregion
    //#region src/tag/scalar/float_json.ts
    var YAML_FLOAT_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$");
    var YAML_FLOAT_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    function resolveYamlFloat$1(source, isExplicit) {
    	if (isExplicit) {
    		if (!YAML_FLOAT_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    		let value = source.toLowerCase();
    		const sign = value[0] === "-" ? -1 : 1;
    		if ("+-".includes(value[0])) value = value.slice(1);
    		if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    		if (value === ".nan") return NaN;
    		const result = sign * parseFloat(value);
    		return Number.isFinite(result) ? result : NOT_RESOLVED;
    	}
    	if (!YAML_FLOAT_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    	const result = Number(source);
    	if (Number.isFinite(result)) return result;
    	return NOT_RESOLVED;
    }
    function representYamlFloat$1(object) {
    	if (isNaN(object)) return ".nan";
    	if (object === Number.POSITIVE_INFINITY) return ".inf";
    	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    	if (Object.is(object, -0)) return "-0.0";
    	const result = object.toString(10);
    	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
    }
    var floatJsonTag = defineScalarTag("tag:yaml.org,2002:float", {
    	implicit: true,
    	implicitFirstChars: ["-", ..."0123456789"],
    	resolve: resolveYamlFloat$1,
    	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    	represent: representYamlFloat$1
    });
    //#endregion
    //#region src/tag/scalar/float_yaml11.ts
    var YAML_FLOAT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    var YAML_FLOAT_SPECIAL_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    function resolveYamlFloat(source) {
    	if (!YAML_FLOAT_PATTERN.test(source)) return NOT_RESOLVED;
    	let value = source.toLowerCase().replace(/_/g, "");
    	const sign = value[0] === "-" ? -1 : 1;
    	if ("+-".includes(value[0])) value = value.slice(1);
    	if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    	if (value === ".nan") return NaN;
    	let result = 0;
    	if (value.includes(":")) {
    		for (const part of value.split(":")) result = result * 60 + Number(part);
    		result *= sign;
    	} else result = sign * parseFloat(value);
    	if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN.test(source)) return result;
    	return NOT_RESOLVED;
    }
    function representYamlFloat(object) {
    	if (isNaN(object)) return ".nan";
    	if (object === Number.POSITIVE_INFINITY) return ".inf";
    	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    	if (Object.is(object, -0)) return "-0.0";
    	const result = object.toString(10);
    	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
    }
    var floatYaml11Tag = defineScalarTag("tag:yaml.org,2002:float", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		".",
    		..."0123456789"
    	],
    	resolve: resolveYamlFloat,
    	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    	represent: representYamlFloat
    });
    //#endregion
    //#region src/tag/scalar/merge.ts
    var mergeTag = defineScalarTag("tag:yaml.org,2002:merge", {
    	implicit: true,
    	implicitFirstChars: ["<"],
    	resolve: (source, isExplicit) => {
    		if (source === "<<" || isExplicit && source === "") return MERGE_KEY;
    		return NOT_RESOLVED;
    	}
    });
    //#endregion
    //#region src/tag/scalar/binary.ts
    var BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;
    function resolveYamlBinary(source) {
    	const input = source.replace(/\s/g, "");
    	if (input.length % 4 !== 0 || !BASE64_PATTERN.test(input)) return NOT_RESOLVED;
    	const binary = atob(input);
    	const result = new Uint8Array(binary.length);
    	for (let index = 0; index < binary.length; index++) result[index] = binary.charCodeAt(index);
    	return result;
    }
    function representYamlBinary(object) {
    	let binary = "";
    	for (let index = 0; index < object.length; index++) binary += String.fromCharCode(object[index]);
    	return btoa(binary);
    }
    var binaryTag = defineScalarTag("tag:yaml.org,2002:binary", {
    	resolve: resolveYamlBinary,
    	identify: (object) => Object.prototype.toString.call(object) === "[object Uint8Array]",
    	represent: representYamlBinary
    });
    //#endregion
    //#region src/tag/scalar/timestamp.ts
    var YAML_DATE_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$");
    var YAML_TIMESTAMP_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
    function resolveYamlTimestamp(source) {
    	let match = YAML_DATE_REGEXP.exec(source);
    	if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(source);
    	if (match === null) return NOT_RESOLVED;
    	const year = +match[1];
    	const month = +match[2] - 1;
    	const day = +match[3];
    	if (!match[4]) {
    		const date = new Date(Date.UTC(year, month, day));
    		if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
    		return date;
    	}
    	const hour = +match[4];
    	const minute = +match[5];
    	const second = +match[6];
    	let fraction = 0;
    	if (hour > 23 || minute > 59 || second > 59) return NOT_RESOLVED;
    	if (match[7]) {
    		let value = match[7].slice(0, 3);
    		while (value.length < 3) value += "0";
    		fraction = +value;
    	}
    	const date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
    	if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
    	if (match[9]) {
    		const offsetHour = +match[10];
    		const offsetMinute = +(match[11] || 0);
    		if (offsetHour > 23 || offsetMinute > 59) return NOT_RESOLVED;
    		const offset = (offsetHour * 60 + offsetMinute) * 6e4;
    		date.setTime(date.getTime() - (match[9] === "-" ? -offset : offset));
    	}
    	return date;
    }
    var timestampTag = defineScalarTag("tag:yaml.org,2002:timestamp", {
    	implicit: true,
    	implicitFirstChars: [..."0123456789"],
    	resolve: resolveYamlTimestamp,
    	identify: (object) => object instanceof Date,
    	represent: (object) => object.toISOString()
    });
    //#endregion
    //#region src/tag/sequence/seq.ts
    var seqTag = defineSequenceTag("tag:yaml.org,2002:seq", {
    	create: () => [],
    	addItem: (container, item) => {
    		container.push(item);
    	},
    	identify: Array.isArray
    });
    //#endregion
    //#region src/common/object.ts
    function isPlainObject(data) {
    	if (data === null || typeof data !== "object" || Array.isArray(data)) return false;
    	const prototype = Object.getPrototypeOf(data);
    	return prototype === null || prototype === Object.prototype;
    }
    function pick(object, keys) {
    	const result = {};
    	for (const key of keys) if (object[key] !== void 0) result[key] = object[key];
    	return result;
    }
    //#endregion
    //#region src/tag/sequence/omap.ts
    var omapTag = defineSequenceTag("tag:yaml.org,2002:omap", {
    	create: () => ({
    		list: [],
    		seen: /* @__PURE__ */ new Set()
    	}),
    	addItem: (carrier, item) => {
    		let key;
    		if (item instanceof Map) {
    			if (item.size !== 1) return "cannot resolve an ordered map item";
    			key = item.keys().next().value;
    		} else if (isPlainObject(item)) {
    			const itemKeys = Object.keys(item);
    			if (itemKeys.length !== 1) return "cannot resolve an ordered map item";
    			key = itemKeys[0];
    		} else return "cannot resolve an ordered map item";
    		if (carrier.seen.has(key)) return "duplicate key in ordered map";
    		carrier.seen.add(key);
    		carrier.list.push(item);
    		return "";
    	},
    	finalize: (carrier) => carrier.list
    });
    //#endregion
    //#region src/tag/sequence/pairs.ts
    var pairsTag = defineSequenceTag("tag:yaml.org,2002:pairs", {
    	create: () => [],
    	addItem: (container, item) => {
    		if (item instanceof Map) {
    			if (item.size !== 1) return "cannot resolve a pairs item";
    			container.push(item.entries().next().value);
    			return "";
    		}
    		if (Object.prototype.toString.call(item) !== "[object Object]") return "cannot resolve a pairs item";
    		const object = item;
    		const keys = Object.keys(object);
    		if (keys.length !== 1) return "cannot resolve a pairs item";
    		container.push([keys[0], object[keys[0]]]);
    		return "";
    	}
    });
    //#endregion
    //#region src/tag/mapping/map.ts
    var mapTag = defineMappingTag("tag:yaml.org,2002:map", {
    	create: () => ({}),
    	identify: isPlainObject,
    	represent: (o) => {
    		const map = /* @__PURE__ */ new Map();
    		for (const key of Object.keys(o)) map.set(key, o[key]);
    		return map;
    	},
    	addPair: (container, key, value) => {
    		if (key !== null && typeof key === "object") return "object-based map does not support complex keys";
    		const normalizedKey = String(key);
    		if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
    			value,
    			enumerable: true,
    			configurable: true,
    			writable: true
    		});
    		else container[normalizedKey] = value;
    		return "";
    	},
    	has: (container, key) => {
    		if (key !== null && typeof key === "object") return false;
    		return Object.prototype.hasOwnProperty.call(container, String(key));
    	},
    	keys: (container) => Object.keys(container),
    	get: (container, key) => container[String(key)]
    });
    //#endregion
    //#region src/tag/mapping/set.ts
    var setTag = defineMappingTag("tag:yaml.org,2002:set", {
    	create: () => /* @__PURE__ */ new Set(),
    	identify: (data) => data instanceof Set,
    	represent: (data) => {
    		const map = /* @__PURE__ */ new Map();
    		for (const key of data) map.set(key, null);
    		return map;
    	},
    	addPair: (container, key, value) => {
    		if (value !== null) return "cannot resolve a set item";
    		container.add(key);
    		return "";
    	},
    	has: (container, key) => container.has(key),
    	keys: (container) => container.keys(),
    	get: () => null
    });
    //#endregion
    //#region src/schema.ts
    function createTagDefinitionMap() {
    	return {
    		scalar: {},
    		sequence: {},
    		mapping: {}
    	};
    }
    function createTagDefinitionListMap() {
    	return {
    		scalar: [],
    		sequence: [],
    		mapping: []
    	};
    }
    function compileTags(tags) {
    	const result = [];
    	for (const tag of tags) {
    		let index = result.length;
    		for (let previousIndex = 0; previousIndex < result.length; previousIndex++) {
    			const previous = result[previousIndex];
    			if (previous.nodeKind === tag.nodeKind && previous.tagName === tag.tagName && previous.matchByTagPrefix === tag.matchByTagPrefix) {
    				index = previousIndex;
    				break;
    			}
    		}
    		result[index] = tag;
    	}
    	return result;
    }
    var Schema = class Schema {
    	tags;
    	implicitScalarTags;
    	implicitScalarByFirstChar;
    	implicitScalarAnyFirstChar;
    	defaultScalarTag;
    	defaultSequenceTag;
    	defaultMappingTag;
    	exact;
    	prefix;
    	constructor(tags) {
    		const compiledTags = compileTags(tags);
    		const implicitScalarTags = [];
    		const exact = createTagDefinitionMap();
    		const prefix = createTagDefinitionListMap();
    		for (const tag of compiledTags) {
    			if (tag.nodeKind === "scalar" && tag.implicit) {
    				if (tag.matchByTagPrefix) throw new Error("Implicit scalar tags cannot match by tag prefix");
    				implicitScalarTags.push(tag);
    			}
    			switch (tag.nodeKind) {
    				case "scalar":
    					if (tag.matchByTagPrefix) prefix.scalar.push(tag);
    					else exact.scalar[tag.tagName] = tag;
    					break;
    				case "sequence":
    					if (tag.matchByTagPrefix) prefix.sequence.push(tag);
    					else exact.sequence[tag.tagName] = tag;
    					break;
    				case "mapping":
    					if (tag.matchByTagPrefix) prefix.mapping.push(tag);
    					else exact.mapping[tag.tagName] = tag;
    					break;
    			}
    		}
    		const implicitScalarAnyFirstChar = implicitScalarTags.filter((tag) => tag.implicitFirstChars === null);
    		const keys = /* @__PURE__ */ new Set();
    		for (const tag of implicitScalarTags) if (tag.implicitFirstChars !== null) for (const key of tag.implicitFirstChars) keys.add(key);
    		const implicitScalarByFirstChar = /* @__PURE__ */ new Map();
    		for (const key of keys) implicitScalarByFirstChar.set(key, implicitScalarTags.filter((tag) => tag.implicitFirstChars === null || tag.implicitFirstChars.indexOf(key) !== -1));
    		const defaultScalarTag = exact.scalar["tag:yaml.org,2002:str"];
    		if (!defaultScalarTag) throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
    		this.tags = compiledTags;
    		this.implicitScalarTags = implicitScalarTags;
    		this.implicitScalarByFirstChar = implicitScalarByFirstChar;
    		this.implicitScalarAnyFirstChar = implicitScalarAnyFirstChar;
    		this.defaultScalarTag = defaultScalarTag;
    		this.defaultSequenceTag = exact.sequence["tag:yaml.org,2002:seq"];
    		this.defaultMappingTag = exact.mapping["tag:yaml.org,2002:map"];
    		this.exact = exact;
    		this.prefix = prefix;
    	}
    	withTags(...tags) {
    		let flatTags = [];
    		for (const tag of tags) flatTags = flatTags.concat(tag);
    		return new Schema([...this.tags, ...flatTags]);
    	}
    };
    var FAILSAFE_SCHEMA = new Schema([
    	strTag,
    	seqTag,
    	mapTag
    ]);
    new Schema([
    	...FAILSAFE_SCHEMA.tags,
    	nullJsonTag,
    	boolJsonTag,
    	intJsonTag,
    	floatJsonTag
    ]);
    var CORE_SCHEMA = new Schema([
    	...FAILSAFE_SCHEMA.tags,
    	nullCoreTag,
    	boolCoreTag,
    	intCoreTag,
    	floatCoreTag
    ]);
    var YAML11_SCHEMA = new Schema([
    	...FAILSAFE_SCHEMA.tags,
    	nullYaml11Tag,
    	boolYaml11Tag,
    	intYaml11Tag,
    	floatYaml11Tag,
    	timestampTag,
    	mergeTag,
    	binaryTag,
    	omapTag,
    	pairsTag,
    	setTag
    ]);
    //#endregion
    //#region src/tag/mapping/real_map.ts
    defineMappingTag("tag:yaml.org,2002:map", {
    	create: () => /* @__PURE__ */ new Map(),
    	addPair: (container, key, value) => {
    		container.set(key, value);
    		return "";
    	},
    	has: (container, key) => container.has(key),
    	keys: (container) => container.keys(),
    	get: (container, key) => container.get(key),
    	identify: (data) => data instanceof Map || isPlainObject(data),
    	represent: (data) => {
    		if (data instanceof Map) return data;
    		const map = /* @__PURE__ */ new Map();
    		const obj = data;
    		for (const key of Object.keys(obj)) map.set(key, obj[key]);
    		return map;
    	}
    });
    //#endregion
    //#region src/tag/mapping/legacy_map.ts
    function normalizeKey(key) {
    	if (Array.isArray(key)) {
    		const array = Array.prototype.slice.call(key);
    		for (let index = 0; index < array.length; index++) {
    			if (Array.isArray(array[index])) return null;
    			if (typeof array[index] === "object" && Object.prototype.toString.call(array[index]) === "[object Object]") array[index] = "[object Object]";
    		}
    		return String(array);
    	}
    	if (typeof key === "object" && Object.prototype.toString.call(key) === "[object Object]") return "[object Object]";
    	return String(key);
    }
    defineMappingTag("tag:yaml.org,2002:map", {
    	create: () => ({}),
    	identify: isPlainObject,
    	represent: (o) => {
    		const map = /* @__PURE__ */ new Map();
    		for (const key of Object.keys(o)) map.set(key, o[key]);
    		return map;
    	},
    	addPair: (container, key, value) => {
    		const normalizedKey = normalizeKey(key);
    		if (normalizedKey === null) return "nested arrays are not supported inside keys";
    		if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
    			value,
    			enumerable: true,
    			configurable: true,
    			writable: true
    		});
    		else container[normalizedKey] = value;
    		return "";
    	},
    	has: (container, key) => {
    		const normalizedKey = normalizeKey(key);
    		return normalizedKey !== null && Object.prototype.hasOwnProperty.call(container, normalizedKey);
    	},
    	keys: (container) => Object.keys(container),
    	get: (container, key) => container[String(key)]
    });
    //#endregion
    //#region src/common/snippet.ts
    var DEFAULT_SNIPPET_OPTIONS = {
    	maxLength: 79,
    	indent: 1,
    	linesBefore: 3,
    	linesAfter: 2
    };
    function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
    	let head = "";
    	let tail = "";
    	const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
    	if (position - lineStart > maxHalfLength) {
    		head = " ... ";
    		lineStart = position - maxHalfLength + head.length;
    	}
    	if (lineEnd - position > maxHalfLength) {
    		tail = " ...";
    		lineEnd = position + maxHalfLength - tail.length;
    	}
    	return {
    		str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "→") + tail,
    		pos: position - lineStart + head.length
    	};
    }
    function padStart(string, max) {
    	return " ".repeat(Math.max(max - string.length, 0)) + string;
    }
    function makeSnippet(mark, options) {
    	if (!mark.buffer) return null;
    	const opts = {
    		...DEFAULT_SNIPPET_OPTIONS,
    		...options
    	};
    	const re = /\r?\n|\r|\0/g;
    	const lineStarts = [0];
    	const lineEnds = [];
    	let match;
    	let foundLineNo = -1;
    	while (match = re.exec(mark.buffer)) {
    		lineEnds.push(match.index);
    		lineStarts.push(match.index + match[0].length);
    		if (mark.position <= match.index && foundLineNo < 0) foundLineNo = lineStarts.length - 2;
    	}
    	if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
    	let result = "";
    	const lineNoLength = Math.min(mark.line + opts.linesAfter, lineEnds.length).toString().length;
    	const maxLineLength = opts.maxLength - (opts.indent + lineNoLength + 3);
    	for (let i = 1; i <= opts.linesBefore; i++) {
    		if (foundLineNo - i < 0) break;
    		const line = getLine(mark.buffer, lineStarts[foundLineNo - i], lineEnds[foundLineNo - i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]), maxLineLength);
    		result = `${" ".repeat(opts.indent)}${padStart((mark.line - i + 1).toString(), lineNoLength)} | ${line.str}\n${result}`;
    	}
    	const line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
    	result += `${" ".repeat(opts.indent)}${padStart((mark.line + 1).toString(), lineNoLength)} | ${line.str}\n`;
    	result += `${"-".repeat(opts.indent + lineNoLength + 3 + line.pos)}^\n`;
    	for (let i = 1; i <= opts.linesAfter; i++) {
    		if (foundLineNo + i >= lineEnds.length) break;
    		const line = getLine(mark.buffer, lineStarts[foundLineNo + i], lineEnds[foundLineNo + i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]), maxLineLength);
    		result += `${" ".repeat(opts.indent)}${padStart((mark.line + i + 1).toString(), lineNoLength)} | ${line.str}\n`;
    	}
    	return result.replace(/\n$/, "");
    }
    //#endregion
    //#region src/common/exception.ts
    function formatError(exception, compact) {
    	let where = "";
    	if (!exception.mark) return exception.reason;
    	if (exception.mark.name) where += `in "${exception.mark.name}" `;
    	where += `(${exception.mark.line + 1}:${exception.mark.column + 1})`;
    	if (!compact && exception.mark.snippet) where += `\n\n${exception.mark.snippet}`;
    	return `${exception.reason} ${where}`;
    }
    var YAMLException = class extends Error {
    	reason;
    	mark;
    	constructor(reason, mark) {
    		super();
    		this.name = "YAMLException";
    		this.reason = reason;
    		this.mark = mark;
    		this.message = formatError(this, false);
    		if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
    	}
    	toString(compact) {
    		return `${this.name}: ${formatError(this, compact)}`;
    	}
    };
    function throwErrorAt(source, position, message, filename = "") {
    	let line = 0;
    	let lineStart = 0;
    	for (let index = 0; index < position; index++) {
    		const ch = source.charCodeAt(index);
    		if (ch === 10) {
    			line++;
    			lineStart = index + 1;
    		} else if (ch === 13) {
    			line++;
    			if (source.charCodeAt(index + 1) === 10) index++;
    			lineStart = index + 1;
    		}
    	}
    	const mark = {
    		name: filename,
    		buffer: source,
    		position,
    		line,
    		column: position - lineStart
    	};
    	mark.snippet = makeSnippet(mark);
    	throw new YAMLException(message, mark);
    }
    //#endregion
    //#region src/parser/parser_scalar.ts
    var NO_RANGE$3 = -1;
    function simpleEscapeSequence(c) {
    	switch (c) {
    		case 48: return "\0";
    		case 97: return "\x07";
    		case 98: return "\b";
    		case 116: return "	";
    		case 9: return "	";
    		case 110: return "\n";
    		case 118: return "\v";
    		case 102: return "\f";
    		case 114: return "\r";
    		case 101: return "\x1B";
    		case 32: return " ";
    		case 34: return "\"";
    		case 47: return "/";
    		case 92: return "\\";
    		case 78: return "";
    		case 95: return "\xA0";
    		case 76: return "\u2028";
    		case 80: return "\u2029";
    		default: return "";
    	}
    }
    var simpleEscapeCheck = new Array(256);
    var simpleEscapeMap = new Array(256);
    for (let i = 0; i < 256; i++) {
    	simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
    	simpleEscapeMap[i] = simpleEscapeSequence(i);
    }
    function charFromCodepoint(c) {
    	if (c <= 65535) return String.fromCharCode(c);
    	return String.fromCharCode((c - 65536 >> 10) + 55296, (c - 65536 & 1023) + 56320);
    }
    function fromHexCode$1(c) {
    	if (c >= 48 && c <= 57) return c - 48;
    	return (c | 32) - 97 + 10;
    }
    function escapedHexLen$1(c) {
    	if (c === 120) return 2;
    	if (c === 117) return 4;
    	return 8;
    }
    function skipFoldedBreaks(input, position, end) {
    	let breaks = 0;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 10) {
    			breaks++;
    			position++;
    		} else if (ch === 13) {
    			breaks++;
    			position++;
    			if (input.charCodeAt(position) === 10) position++;
    		} else if (ch === 32 || ch === 9) position++;
    		else break;
    	}
    	return {
    		position,
    		breaks
    	};
    }
    function foldedBreaks(count) {
    	if (count === 1) return " ";
    	return "\n".repeat(count - 1);
    }
    function getPlainValue(input, start, end) {
    	let result = "";
    	let position = start;
    	let captureStart = start;
    	let captureEnd = start;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 10 || ch === 13) {
    			result += input.slice(captureStart, captureEnd);
    			const fold = skipFoldedBreaks(input, position, end);
    			result += foldedBreaks(fold.breaks);
    			position = captureStart = captureEnd = fold.position;
    		} else {
    			position++;
    			if (ch !== 32 && ch !== 9) captureEnd = position;
    		}
    	}
    	return result + input.slice(captureStart, captureEnd);
    }
    function getSingleQuotedValue(input, start, end) {
    	let result = "";
    	let position = start;
    	let captureStart = start;
    	let captureEnd = start;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 39) {
    			result += input.slice(captureStart, position) + "'";
    			position += 2;
    			captureStart = captureEnd = position;
    		} else if (ch === 10 || ch === 13) {
    			result += input.slice(captureStart, captureEnd);
    			const fold = skipFoldedBreaks(input, position, end);
    			result += foldedBreaks(fold.breaks);
    			position = captureStart = captureEnd = fold.position;
    		} else {
    			position++;
    			if (ch !== 32 && ch !== 9) captureEnd = position;
    		}
    	}
    	return result + input.slice(captureStart, end);
    }
    function getDoubleQuotedValue(input, start, end) {
    	let result = "";
    	let position = start;
    	let captureStart = start;
    	let captureEnd = start;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 92) {
    			result += input.slice(captureStart, position);
    			position++;
    			const escaped = input.charCodeAt(position);
    			if (escaped === 10 || escaped === 13) position = skipFoldedBreaks(input, position, end).position;
    			else if (escaped < 256 && simpleEscapeCheck[escaped]) {
    				result += simpleEscapeMap[escaped];
    				position++;
    			} else {
    				let hexLength = escapedHexLen$1(escaped);
    				let hexResult = 0;
    				for (; hexLength > 0; hexLength--) {
    					position++;
    					const digit = fromHexCode$1(input.charCodeAt(position));
    					hexResult = (hexResult << 4) + digit;
    				}
    				result += charFromCodepoint(hexResult);
    				position++;
    			}
    			captureStart = captureEnd = position;
    		} else if (ch === 10 || ch === 13) {
    			result += input.slice(captureStart, captureEnd);
    			const fold = skipFoldedBreaks(input, position, end);
    			result += foldedBreaks(fold.breaks);
    			position = captureStart = captureEnd = fold.position;
    		} else {
    			position++;
    			if (ch !== 32 && ch !== 9) captureEnd = position;
    		}
    	}
    	return result + input.slice(captureStart, end);
    }
    function getBlockValue(input, start, end, indent, chomping, folded) {
    	const textIndent = indent < 0 ? 0 : indent;
    	const region = input.slice(start, end).replace(/\r\n?/g, "\n");
    	const lines = region === "" ? [] : (region.endsWith("\n") ? region.slice(0, -1) : region).split("\n");
    	let result = "";
    	let didReadContent = false;
    	let emptyLines = 0;
    	let atMoreIndented = false;
    	for (const line of lines) {
    		let column = 0;
    		while (column < textIndent && line.charCodeAt(column) === 32) column++;
    		if (indent < 0 || column >= line.length) {
    			emptyLines++;
    			continue;
    		}
    		const content = line.slice(textIndent);
    		const first = content.charCodeAt(0);
    		if (folded) if (first === 32 || first === 9) {
    			atMoreIndented = true;
    			result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    		} else if (atMoreIndented) {
    			atMoreIndented = false;
    			result += "\n".repeat(emptyLines + 1);
    		} else if (emptyLines === 0) {
    			if (didReadContent) result += " ";
    		} else result += "\n".repeat(emptyLines);
    		else result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    		result += content;
    		didReadContent = true;
    		emptyLines = 0;
    	}
    	if (chomping === 3) result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    	else if (chomping !== 2) {
    		if (didReadContent) result += "\n";
    	}
    	return result;
    }
    function getScalarValue(input, scalar) {
    	if (scalar.valueStart === NO_RANGE$3) return "";
    	const { valueStart, valueEnd } = scalar;
    	if (scalar.fast) return input.slice(valueStart, valueEnd);
    	switch (scalar.style) {
    		case 2: return getSingleQuotedValue(input, valueStart, valueEnd);
    		case 3: return getDoubleQuotedValue(input, valueStart, valueEnd);
    		case 4: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, false);
    		case 5: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, true);
    		default: return getPlainValue(input, valueStart, valueEnd);
    	}
    }
    //#endregion
    //#region src/common/tagname.ts
    var DEFAULT_TAG_HANDLERS = {
    	"!": "!",
    	"!!": "tag:yaml.org,2002:"
    };
    function tagNameFull(rawTag, tagHandlers) {
    	if (rawTag.startsWith("!<") && rawTag.endsWith(">")) return decodeURIComponent(rawTag.slice(2, -1));
    	const handleEnd = rawTag.indexOf("!", 1);
    	const handle = handleEnd === -1 ? "!" : rawTag.slice(0, handleEnd + 1);
    	const prefix = tagHandlers?.[handle] ?? DEFAULT_TAG_HANDLERS[handle] ?? handle;
    	return decodeURIComponent(prefix) + decodeURIComponent(rawTag.slice(handle.length));
    }
    //#endregion
    //#region src/parser/constructor.ts
    var NO_RANGE$2 = -1;
    var DEFAULT_CONSTRUCTOR_OPTIONS = {
    	filename: "",
    	schema: CORE_SCHEMA,
    	json: false,
    	maxTotalMergeKeys: 1e4,
    	maxAliases: -1
    };
    function eventPosition$1(event) {
    	if ("tagStart" in event && event.tagStart !== NO_RANGE$2) return event.tagStart;
    	if ("anchorStart" in event && event.anchorStart !== NO_RANGE$2) return event.anchorStart;
    	if ("valueStart" in event && event.valueStart !== NO_RANGE$2) return event.valueStart;
    	if ("start" in event) return event.start;
    	return 0;
    }
    function throwError$1(state, message) {
    	throwErrorAt(state.source, state.position, message, state.filename);
    }
    function finalizeCollection(state, position, tag, carrier) {
    	try {
    		return tag.finalize(carrier);
    	} catch (error) {
    		if (error instanceof YAMLException) throw error;
    		throwErrorAt(state.source, position, error instanceof Error ? error.message : String(error), state.filename);
    	}
    }
    function lookupTag(exact, prefix, tagName) {
    	const exactTag = exact[tagName];
    	if (exactTag) return exactTag;
    	for (const tag of prefix) if (tagName.startsWith(tag.tagName)) return tag;
    }
    function findExplicitTag(state, exact, prefix, tagName, nodeKind) {
    	const tag = lookupTag(exact, prefix, tagName);
    	if (tag) return tag;
    	throwError$1(state, `unknown ${nodeKind} tag !<${tagName}>`);
    }
    function constructScalar(state, event) {
    	const source = getScalarValue(state.source, event);
    	const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
    	const strTag = state.schema.defaultScalarTag;
    	if (rawTag !== "") {
    		if (rawTag === "!") return {
    			value: source,
    			tag: strTag
    		};
    		const tagName = tagNameFull(rawTag, state.tagHandlers);
    		const scalarTag = lookupTag(state.schema.exact.scalar, state.schema.prefix.scalar, tagName);
    		if (scalarTag) {
    			const result = scalarTag.resolve(source, true, tagName);
    			if (result === NOT_RESOLVED) throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
    			return {
    				value: result,
    				tag: scalarTag
    			};
    		}
    		const collectionTagDef = lookupTag(state.schema.exact.mapping, state.schema.prefix.mapping, tagName) ?? lookupTag(state.schema.exact.sequence, state.schema.prefix.sequence, tagName);
    		if (collectionTagDef) {
    			if (source !== "") throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
    			const carrier = collectionTagDef.create(tagName);
    			return {
    				value: collectionTagDef.carrierIsResult ? carrier : finalizeCollection(state, state.position, collectionTagDef, carrier),
    				tag: collectionTagDef
    			};
    		}
    		throwError$1(state, `unknown scalar tag !<${tagName}>`);
    	}
    	if (event.style === 1) {
    		const candidates = state.schema.implicitScalarByFirstChar.get(source.charAt(0)) ?? state.schema.implicitScalarAnyFirstChar;
    		for (const tag of candidates) {
    			const result = tag.resolve(source, false, tag.tagName);
    			if (result !== NOT_RESOLVED) return {
    				value: result,
    				tag
    			};
    		}
    	}
    	return {
    		value: strTag.resolve(source, false, strTag.tagName),
    		tag: strTag
    	};
    }
    function collectionTag(state, event, exact, prefix, defaultTagName, nodeKind) {
    	const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
    	const tagName = rawTag === "" || rawTag === "!" ? defaultTagName : tagNameFull(rawTag, state.tagHandlers);
    	return {
    		tagName,
    		tag: findExplicitTag(state, exact, prefix, tagName, nodeKind)
    	};
    }
    function isMappingTag(tag) {
    	return tag.nodeKind === "mapping";
    }
    function mergeKeys(state, frame, source, sourceTag) {
    	for (const sourceKey of sourceTag.keys(source)) {
    		if (state.maxTotalMergeKeys !== -1 && ++state.totalMergeKeys > state.maxTotalMergeKeys) throwError$1(state, `merge keys exceeded maxTotalMergeKeys (${state.maxTotalMergeKeys})`);
    		if (frame.tag.has(frame.value, sourceKey)) continue;
    		const err = frame.tag.addPair(frame.value, sourceKey, sourceTag.get(source, sourceKey));
    		if (err) throwError$1(state, err);
    		(frame.overridable ??= /* @__PURE__ */ new Set()).add(sourceKey);
    	}
    }
    function mergeSource(state, frame, source, sourceTag) {
    	state.position = frame.keyPosition;
    	if (isMappingTag(sourceTag)) mergeKeys(state, frame, source, sourceTag);
    	else if (sourceTag.nodeKind === "sequence" && Array.isArray(source)) for (const element of source) mergeKeys(state, frame, element, frame.tag);
    	else throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
    }
    function addMappingValue(state, frame, key, value, tag) {
    	state.position = frame.keyPosition;
    	if (key === MERGE_KEY) {
    		mergeSource(state, frame, value, tag);
    		return;
    	}
    	if (!state.json && frame.tag.has(frame.value, key) && !frame.overridable?.has(key)) throwError$1(state, "duplicated mapping key");
    	const err = frame.tag.addPair(frame.value, key, value);
    	if (err) throwError$1(state, err);
    	frame.overridable?.delete(key);
    }
    function addValue(state, value, tag) {
    	const frame = state.frames[state.frames.length - 1];
    	if (frame.kind === "document") {
    		frame.value = value;
    		frame.hasValue = true;
    	} else if (frame.kind === "sequence") {
    		if (frame.merge) {
    			if (!isMappingTag(tag)) throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
    		}
    		const err = frame.tag.addItem(frame.value, value, frame.index++);
    		if (err) throwError$1(state, err);
    	} else if (frame.hasKey) {
    		const key = frame.key;
    		frame.key = void 0;
    		frame.hasKey = false;
    		addMappingValue(state, frame, key, value, tag);
    	} else {
    		frame.key = value;
    		frame.keyPosition = state.position;
    		frame.hasKey = true;
    	}
    }
    function storeAnchor(state, event, value, tag, isValueFinal) {
    	if (event.anchorStart !== NO_RANGE$2) {
    		const anchor = {
    			value,
    			tag,
    			isValueFinal
    		};
    		state.anchors.set(state.source.slice(event.anchorStart, event.anchorEnd), anchor);
    		return anchor;
    	}
    	return null;
    }
    function constructFromEvents(events, options) {
    	const state = {
    		...DEFAULT_CONSTRUCTOR_OPTIONS,
    		...options,
    		events,
    		documents: [],
    		eventIndex: 0,
    		position: 0,
    		frames: [],
    		anchors: /* @__PURE__ */ new Map(),
    		tagHandlers: Object.create(null),
    		totalMergeKeys: 0,
    		aliasCount: 0
    	};
    	while (state.eventIndex < state.events.length) {
    		const event = state.events[state.eventIndex++];
    		state.position = eventPosition$1(event);
    		switch (event.type) {
    			case 1:
    				state.anchors = /* @__PURE__ */ new Map();
    				state.aliasCount = 0;
    				state.tagHandlers = Object.create(null);
    				for (const directive of event.directives) if (directive.kind === "tag") state.tagHandlers[directive.handle] = directive.prefix;
    				state.frames.push({
    					kind: "document",
    					position: state.position,
    					value: void 0,
    					hasValue: false
    				});
    				break;
    			case 4: {
    				const { value, tag } = constructScalar(state, event);
    				storeAnchor(state, event, value, tag, true);
    				addValue(state, value, tag);
    				break;
    			}
    			case 2: {
    				const definition = collectionTag(state, event, state.schema.exact.sequence, state.schema.prefix.sequence, "tag:yaml.org,2002:seq", "sequence");
    				const value = definition.tag.create(definition.tagName);
    				const anchor = storeAnchor(state, event, value, definition.tag, definition.tag.carrierIsResult);
    				const parent = state.frames[state.frames.length - 1];
    				const merge = parent !== void 0 && parent.kind === "mapping" && parent.hasKey && parent.key === MERGE_KEY;
    				state.frames.push({
    					kind: "sequence",
    					position: state.position,
    					value,
    					tag: definition.tag,
    					anchor,
    					index: 0,
    					merge
    				});
    				break;
    			}
    			case 3: {
    				const definition = collectionTag(state, event, state.schema.exact.mapping, state.schema.prefix.mapping, "tag:yaml.org,2002:map", "mapping");
    				const value = definition.tag.create(definition.tagName);
    				const anchor = storeAnchor(state, event, value, definition.tag, definition.tag.carrierIsResult);
    				state.frames.push({
    					kind: "mapping",
    					position: state.position,
    					value,
    					tag: definition.tag,
    					anchor,
    					key: void 0,
    					keyPosition: state.position,
    					hasKey: false,
    					overridable: null
    				});
    				break;
    			}
    			case 5: {
    				if (state.maxAliases !== -1 && ++state.aliasCount > state.maxAliases) throwError$1(state, `aliases exceeded maxAliases (${state.maxAliases})`);
    				const name = state.source.slice(event.anchorStart, event.anchorEnd);
    				const anchor = state.anchors.get(name);
    				if (!anchor) throwError$1(state, `unidentified alias "${name}"`);
    				if (!anchor.isValueFinal) throwError$1(state, `recursive alias "${name}" is not supported for tag ${anchor.tag.tagName} because it uses finalize()`);
    				addValue(state, anchor.value, anchor.tag);
    				break;
    			}
    			case 6: {
    				const frame = state.frames.pop();
    				if (frame.kind === "document") state.documents.push(frame.value);
    				else {
    					const value = frame.tag.carrierIsResult ? frame.value : finalizeCollection(state, frame.position, frame.tag, frame.value);
    					if (frame.anchor) {
    						frame.anchor.value = value;
    						frame.anchor.isValueFinal = true;
    					}
    					addValue(state, value, frame.tag);
    				}
    				break;
    			}
    		}
    	}
    	return state.documents;
    }
    //#endregion
    //#region src/parser/parser.ts
    var NO_RANGE$1 = -1;
    var HAS_OWN = Object.prototype.hasOwnProperty;
    var CONTEXT_FLOW_IN = 1;
    var CONTEXT_FLOW_OUT = 2;
    var CONTEXT_BLOCK_IN = 3;
    var CONTEXT_BLOCK_OUT = 4;
    var PATTERN_NON_PRINTABLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
    var PATTERN_FLOW_INDICATORS = /[,\[\]{}]/;
    var PATTERN_TAG_HANDLE = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
    var NS_URI_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`;
    var NS_TAG_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
    var PATTERN_TAG_URI = new RegExp(`^(?:${NS_URI_CHAR})*$`);
    var PATTERN_TAG_SUFFIX = new RegExp(`^(?:${NS_TAG_CHAR})+$`);
    var PATTERN_TAG_PREFIX = new RegExp(`^(?:!(?:${NS_URI_CHAR})*|${NS_TAG_CHAR}(?:${NS_URI_CHAR})*)$`);
    var DEFAULT_PARSER_OPTIONS = {
    	filename: "",
    	maxDepth: 100
    };
    function addDocumentEvent(state, explicitStart, explicitEnd) {
    	state.events.push({
    		type: 1,
    		explicitStart,
    		explicitEnd,
    		directives: state.directives
    	});
    }
    function addSequenceEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
    	state.events.push({
    		type: 2,
    		start,
    		anchorStart,
    		anchorEnd,
    		tagStart,
    		tagEnd,
    		style
    	});
    }
    function addMappingEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
    	state.events.push({
    		type: 3,
    		start,
    		anchorStart,
    		anchorEnd,
    		tagStart,
    		tagEnd,
    		style
    	});
    }
    function insertFlowPairMappingEvent(state, snapshot) {
    	state.events.splice(snapshot.eventsLength, 0, {
    		type: 3,
    		start: snapshot.position,
    		anchorStart: NO_RANGE$1,
    		anchorEnd: NO_RANGE$1,
    		tagStart: NO_RANGE$1,
    		tagEnd: NO_RANGE$1,
    		style: 2
    	});
    }
    function addScalarEvent(state, valueStart, valueEnd, anchorStart, anchorEnd, tagStart, tagEnd, style, chomping = 1, indent = -1, fast = false) {
    	state.events.push({
    		type: 4,
    		valueStart,
    		valueEnd,
    		anchorStart,
    		anchorEnd,
    		tagStart,
    		tagEnd,
    		style,
    		chomping,
    		indent,
    		fast
    	});
    }
    function addAliasEvent(state, anchorStart, anchorEnd) {
    	state.events.push({
    		type: 5,
    		anchorStart,
    		anchorEnd
    	});
    }
    function addPopEvent(state) {
    	state.events.push({ type: 6 });
    }
    function addEmptyScalarEvent(state) {
    	addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, 1);
    }
    function emptyProperties() {
    	return {
    		anchorStart: NO_RANGE$1,
    		anchorEnd: NO_RANGE$1,
    		tagStart: NO_RANGE$1,
    		tagEnd: NO_RANGE$1
    	};
    }
    function snapshotState(state) {
    	return {
    		position: state.position,
    		line: state.line,
    		lineStart: state.lineStart,
    		lineIndent: state.lineIndent,
    		firstTabInLine: state.firstTabInLine,
    		eventsLength: state.events.length
    	};
    }
    function restoreState(state, snapshot) {
    	state.position = snapshot.position;
    	state.line = snapshot.line;
    	state.lineStart = snapshot.lineStart;
    	state.lineIndent = snapshot.lineIndent;
    	state.firstTabInLine = snapshot.firstTabInLine;
    	state.events.length = snapshot.eventsLength;
    }
    function throwError(state, message) {
    	throwErrorAt(state.input.slice(0, state.length), state.position, message, state.filename);
    }
    function isEol(c) {
    	return c === 10 || c === 13;
    }
    function isWhiteSpace(c) {
    	return c === 9 || c === 32;
    }
    function isWsOrEol(c) {
    	return isWhiteSpace(c) || isEol(c);
    }
    function isWsOrEolOrEnd(c) {
    	return c === 0 || isWsOrEol(c);
    }
    function isFlowIndicator(c) {
    	return c === 44 || c === 91 || c === 93 || c === 123 || c === 125;
    }
    function fromDecimalCode(c) {
    	return c >= 48 && c <= 57 ? c - 48 : -1;
    }
    function fromHexCode(c) {
    	if (c >= 48 && c <= 57) return c - 48;
    	const lc = c | 32;
    	if (lc >= 97 && lc <= 102) return lc - 97 + 10;
    	return -1;
    }
    function escapedHexLen(c) {
    	if (c === 120) return 2;
    	if (c === 117) return 4;
    	if (c === 85) return 8;
    	return 0;
    }
    function isSimpleEscape(c) {
    	return c === 48 || c === 97 || c === 98 || c === 116 || c === 9 || c === 110 || c === 118 || c === 102 || c === 114 || c === 101 || c === 32 || c === 34 || c === 47 || c === 92 || c === 78 || c === 95 || c === 76 || c === 80;
    }
    function consumeLineBreak(state) {
    	if (state.input.charCodeAt(state.position) === 10) state.position++;
    	else {
    		state.position++;
    		if (state.input.charCodeAt(state.position) === 10) state.position++;
    	}
    	state.line++;
    	state.lineStart = state.position;
    	state.lineIndent = 0;
    	state.firstTabInLine = -1;
    }
    function skipSeparationSpace(state, allowComments) {
    	let lineBreaks = 0;
    	let ch = state.input.charCodeAt(state.position);
    	let hasSeparation = state.position === state.lineStart || isWsOrEol(state.input.charCodeAt(state.position - 1));
    	while (ch !== 0) {
    		while (isWhiteSpace(ch)) {
    			hasSeparation = true;
    			if (ch === 9 && state.firstTabInLine === -1) state.firstTabInLine = state.position;
    			ch = state.input.charCodeAt(++state.position);
    		}
    		if (allowComments && hasSeparation && ch === 35) do
    			ch = state.input.charCodeAt(++state.position);
    		while (!isEol(ch) && ch !== 0);
    		if (!isEol(ch)) break;
    		consumeLineBreak(state);
    		lineBreaks++;
    		hasSeparation = true;
    		ch = state.input.charCodeAt(state.position);
    		while (ch === 32) {
    			state.lineIndent++;
    			ch = state.input.charCodeAt(++state.position);
    		}
    	}
    	return lineBreaks;
    }
    function testDocumentSeparator(state, position = state.position) {
    	const ch = state.input.charCodeAt(position);
    	if ((ch === 45 || ch === 46) && ch === state.input.charCodeAt(position + 1) && ch === state.input.charCodeAt(position + 2)) {
    		const following = state.input.charCodeAt(position + 3);
    		return following === 0 || isWsOrEol(following);
    	}
    	return false;
    }
    function skipUntilLineEnd(state) {
    	let ch = state.input.charCodeAt(state.position);
    	while (ch !== 0 && !isEol(ch)) ch = state.input.charCodeAt(++state.position);
    }
    function checkPrintable(state, start, end) {
    	if (PATTERN_NON_PRINTABLE.test(state.input.slice(start, end))) throwError(state, "the stream contains non-printable characters");
    }
    function readTagProperty(state, props, inFlow) {
    	if (state.input.charCodeAt(state.position) !== 33) return false;
    	if (props.tagStart !== NO_RANGE$1) throwError(state, "duplication of a tag property");
    	const start = state.position;
    	let isVerbatim = false;
    	let isNamed = false;
    	let tagHandle = "!";
    	let ch = state.input.charCodeAt(++state.position);
    	if (ch === 60) {
    		isVerbatim = true;
    		ch = state.input.charCodeAt(++state.position);
    	} else if (ch === 33) {
    		isNamed = true;
    		tagHandle = "!!";
    		ch = state.input.charCodeAt(++state.position);
    	}
    	let suffixStart = state.position;
    	let tagName;
    	if (isVerbatim) {
    		while (ch !== 0 && ch !== 62) ch = state.input.charCodeAt(++state.position);
    		if (ch !== 62) throwError(state, "unexpected end of the stream within a verbatim tag");
    		tagName = state.input.slice(suffixStart, state.position);
    		state.position++;
    	} else {
    		while (ch !== 0 && !isWsOrEol(ch) && !(inFlow && isFlowIndicator(ch))) {
    			if (ch === 33) if (!isNamed) {
    				tagHandle = state.input.slice(suffixStart - 1, state.position + 1);
    				if (!PATTERN_TAG_HANDLE.test(tagHandle)) throwError(state, "named tag handle cannot contain such characters");
    				isNamed = true;
    				suffixStart = state.position + 1;
    			} else throwError(state, "tag suffix cannot contain exclamation marks");
    			ch = state.input.charCodeAt(++state.position);
    		}
    		tagName = state.input.slice(suffixStart, state.position);
    		if (PATTERN_FLOW_INDICATORS.test(tagName)) throwError(state, "tag suffix cannot contain flow indicator characters");
    	}
    	if (tagName && !(isVerbatim ? PATTERN_TAG_URI.test(tagName) : PATTERN_TAG_SUFFIX.test(tagName))) throwError(state, `tag name cannot contain such characters: ${tagName}`);
    	if (!isVerbatim && tagHandle !== "!" && tagHandle !== "!!" && !HAS_OWN.call(state.tagHandlers, tagHandle)) throwError(state, `undeclared tag handle "${tagHandle}"`);
    	props.tagStart = start;
    	props.tagEnd = state.position;
    	return true;
    }
    function readAnchorProperty(state, props) {
    	if (state.input.charCodeAt(state.position) !== 38) return false;
    	if (props.anchorStart !== NO_RANGE$1) throwError(state, "duplication of an anchor property");
    	state.position++;
    	const start = state.position;
    	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
    	if (state.position === start) throwError(state, "name of an anchor node must contain at least one character");
    	props.anchorStart = start;
    	props.anchorEnd = state.position;
    	return true;
    }
    function readAlias(state, props) {
    	if (state.input.charCodeAt(state.position) !== 42) return false;
    	if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) throwError(state, "alias node should not have any properties");
    	state.position++;
    	const start = state.position;
    	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
    	if (state.position === start) throwError(state, "name of an alias node must contain at least one character");
    	addAliasEvent(state, start, state.position);
    	return true;
    }
    function readFlowScalarBreak(state, nodeIndent) {
    	skipSeparationSpace(state, false);
    	if (state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
    }
    function readSingleQuotedScalar(state, nodeIndent, props) {
    	if (state.input.charCodeAt(state.position) !== 39) return false;
    	state.position++;
    	const start = state.position;
    	let simple = true;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const ch = state.input.charCodeAt(state.position);
    		if (ch === 39) {
    			if (state.input.charCodeAt(state.position + 1) === 39) {
    				simple = false;
    				state.position += 2;
    				continue;
    			}
    			const end = state.position;
    			state.position++;
    			addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 2, 1, -1, simple);
    			return true;
    		}
    		if (isEol(ch)) {
    			simple = false;
    			readFlowScalarBreak(state, nodeIndent);
    		} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a single quoted scalar");
    		else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
    		else state.position++;
    	}
    	throwError(state, "unexpected end of the stream within a single quoted scalar");
    }
    function readDoubleQuotedScalar(state, nodeIndent, props) {
    	if (state.input.charCodeAt(state.position) !== 34) return false;
    	state.position++;
    	const start = state.position;
    	let simple = true;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const ch = state.input.charCodeAt(state.position);
    		if (ch === 34) {
    			const end = state.position;
    			state.position++;
    			addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 3, 1, -1, simple);
    			return true;
    		}
    		if (ch === 92) {
    			simple = false;
    			const escaped = state.input.charCodeAt(++state.position);
    			if (isEol(escaped)) readFlowScalarBreak(state, nodeIndent);
    			else if (isSimpleEscape(escaped)) state.position++;
    			else {
    				let hexLength = escapedHexLen(escaped);
    				if (hexLength === 0) throwError(state, "unknown escape sequence");
    				while (hexLength-- > 0) {
    					state.position++;
    					if (fromHexCode(state.input.charCodeAt(state.position)) < 0) throwError(state, "expected hexadecimal character");
    				}
    				state.position++;
    			}
    		} else if (isEol(ch)) {
    			simple = false;
    			readFlowScalarBreak(state, nodeIndent);
    		} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a double quoted scalar");
    		else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
    		else state.position++;
    	}
    	throwError(state, "unexpected end of the stream within a double quoted scalar");
    }
    function readBlockScalar(state, parentIndent, props) {
    	const ch = state.input.charCodeAt(state.position);
    	let chomping = 1;
    	let indent = -1;
    	let detectedIndent = false;
    	if (ch !== 124 && ch !== 62) return false;
    	const style = ch === 124 ? 4 : 5;
    	state.position++;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const current = state.input.charCodeAt(state.position);
    		const digit = fromDecimalCode(current);
    		if (current === 43 || current === 45) {
    			if (chomping !== 1) throwError(state, "repeat of a chomping mode identifier");
    			chomping = current === 43 ? 3 : 2;
    			state.position++;
    		} else if (digit >= 0) {
    			if (digit === 0) throwError(state, "bad explicit indentation width of a block scalar; it cannot be less than one");
    			if (detectedIndent) throwError(state, "repeat of an indentation width identifier");
    			indent = parentIndent + digit - 1;
    			detectedIndent = true;
    			state.position++;
    		} else break;
    	}
    	let hadWhitespace = false;
    	while (isWhiteSpace(state.input.charCodeAt(state.position))) {
    		hadWhitespace = true;
    		state.position++;
    	}
    	if (hadWhitespace && state.input.charCodeAt(state.position) === 35) skipUntilLineEnd(state);
    	if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
    	else if (state.input.charCodeAt(state.position) !== 0) throwError(state, "a line break is expected");
    	let contentIndent = detectedIndent ? indent : -1;
    	let maxLeadingIndent = 0;
    	const valueStart = state.position;
    	let valueEnd = state.position;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const linePosition = state.position;
    		let column = 0;
    		while (state.input.charCodeAt(linePosition + column) === 32) column++;
    		const first = state.input.charCodeAt(linePosition + column);
    		if (first === 0) {
    			if (contentIndent >= 0) {
    				if (column > contentIndent) valueEnd = linePosition + column;
    			} else if (column > 0) valueEnd = linePosition + column;
    			break;
    		}
    		if (linePosition === state.lineStart && testDocumentSeparator(state, linePosition)) break;
    		if (!detectedIndent && contentIndent === -1 && isEol(first)) maxLeadingIndent = Math.max(maxLeadingIndent, column);
    		if (!detectedIndent && contentIndent === -1 && !isEol(first)) {
    			if (first === 9 && column < parentIndent) {
    				state.position = linePosition + column;
    				throwError(state, "tab characters must not be used in indentation");
    			}
    			if (column < maxLeadingIndent) {
    				state.position = linePosition + column;
    				throwError(state, "bad indentation of a mapping entry");
    			}
    		}
    		if (contentIndent === -1 && first !== 0 && !isEol(first) && column < parentIndent) {
    			state.lineIndent = column;
    			state.position = linePosition + column;
    			break;
    		}
    		if (!detectedIndent && first !== 0 && !isEol(first) && contentIndent === -1) contentIndent = column;
    		const requiredIndent = contentIndent === -1 ? parentIndent + 1 : contentIndent;
    		if (first !== 0 && !isEol(first) && column < requiredIndent) {
    			state.lineIndent = column;
    			state.position = linePosition + column;
    			break;
    		}
    		skipUntilLineEnd(state);
    		valueEnd = state.position;
    		if (isEol(state.input.charCodeAt(state.position))) {
    			consumeLineBreak(state);
    			valueEnd = state.position;
    		}
    	}
    	checkPrintable(state, valueStart, valueEnd);
    	addScalarEvent(state, valueStart, valueEnd, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, style, chomping, contentIndent);
    	return true;
    }
    function canStartPlainScalar(state, nodeContext) {
    	const ch = state.input.charCodeAt(state.position);
    	const inFlow = nodeContext === CONTEXT_FLOW_IN;
    	if (ch === 0 || isWsOrEol(ch) || ch === 35 || ch === 38 || ch === 42 || ch === 33 || ch === 124 || ch === 62 || ch === 39 || ch === 34 || ch === 37 || ch === 64 || ch === 96 || inFlow && isFlowIndicator(ch)) return false;
    	if (ch === 63 || ch === 45) {
    		const following = state.input.charCodeAt(state.position + 1);
    		if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) return false;
    	}
    	return true;
    }
    function readPlainScalar(state, nodeIndent, nodeContext, props) {
    	if (!canStartPlainScalar(state, nodeContext)) return false;
    	const start = state.position;
    	let end = state.position;
    	let ch = state.input.charCodeAt(state.position);
    	const inFlow = nodeContext === CONTEXT_FLOW_IN;
    	let multiline = false;
    	while (ch !== 0) {
    		if (state.position === state.lineStart && testDocumentSeparator(state)) break;
    		if (ch === 58) {
    			const following = state.input.charCodeAt(state.position + 1);
    			if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) break;
    		} else if (ch === 35) {
    			if (isWsOrEol(state.input.charCodeAt(state.position - 1))) break;
    		} else if (inFlow && isFlowIndicator(ch)) break;
    		else if (isEol(ch)) {
    			const savedPosition = state.position;
    			const savedLine = state.line;
    			const savedLineStart = state.lineStart;
    			const savedLineIndent = state.lineIndent;
    			skipSeparationSpace(state, false);
    			if (state.lineIndent >= nodeIndent) {
    				multiline = true;
    				ch = state.input.charCodeAt(state.position);
    				continue;
    			}
    			state.position = savedPosition;
    			state.line = savedLine;
    			state.lineStart = savedLineStart;
    			state.lineIndent = savedLineIndent;
    			break;
    		}
    		if (!isWhiteSpace(ch)) end = state.position + 1;
    		ch = state.input.charCodeAt(++state.position);
    	}
    	if (end === start) return false;
    	checkPrintable(state, start, end);
    	addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1, 1, -1, !multiline);
    	return true;
    }
    function skipFlowSeparationSpace(state, nodeIndent) {
    	const startLine = state.line;
    	skipSeparationSpace(state, true);
    	if (state.line > startLine && state.lineIndent < nodeIndent || state.firstTabInLine !== -1 && state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
    }
    function readFlowCollection(state, nodeIndent, props) {
    	const ch = state.input.charCodeAt(state.position);
    	const isMapping = ch === 123;
    	const start = state.position;
    	let readNext = true;
    	if (ch !== 91 && ch !== 123) return false;
    	const terminator = isMapping ? 125 : 93;
    	if (isMapping) addMappingEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 2);
    	else addSequenceEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 2);
    	state.position++;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		skipFlowSeparationSpace(state, nodeIndent);
    		let ch = state.input.charCodeAt(state.position);
    		if (ch === terminator) {
    			state.position++;
    			addPopEvent(state);
    			return true;
    		} else if (!readNext) throwError(state, "missed comma between flow collection entries");
    		else if (ch === 44) throwError(state, "expected the node content, but found ','");
    		let isPair = false;
    		let isExplicitPair = false;
    		if (ch === 63 && isWsOrEol(state.input.charCodeAt(state.position + 1))) {
    			isPair = isExplicitPair = true;
    			state.position += 1;
    			skipFlowSeparationSpace(state, nodeIndent);
    		}
    		const entryLine = state.line;
    		const entryStart = snapshotState(state);
    		const keyWasRead = parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
    		skipFlowSeparationSpace(state, nodeIndent);
    		ch = state.input.charCodeAt(state.position);
    		if ((isMapping || isExplicitPair || state.line === entryLine) && ch === 58) {
    			isPair = true;
    			state.position++;
    			skipFlowSeparationSpace(state, nodeIndent);
    			if (!isMapping) {
    				insertFlowPairMappingEvent(state, entryStart);
    				if (!keyWasRead) addEmptyScalarEvent(state);
    			} else if (!keyWasRead) addEmptyScalarEvent(state);
    			if (!parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true)) addEmptyScalarEvent(state);
    			skipFlowSeparationSpace(state, nodeIndent);
    			if (!isMapping) addPopEvent(state);
    		} else if (isMapping && isPair) {
    			if (!keyWasRead) addEmptyScalarEvent(state);
    			addEmptyScalarEvent(state);
    		} else if (isMapping) addEmptyScalarEvent(state);
    		else if (isPair) {
    			insertFlowPairMappingEvent(state, entryStart);
    			if (!keyWasRead) addEmptyScalarEvent(state);
    			addEmptyScalarEvent(state);
    			addPopEvent(state);
    		}
    		ch = state.input.charCodeAt(state.position);
    		if (ch === 44) {
    			readNext = true;
    			state.position++;
    		} else readNext = false;
    	}
    	throwError(state, "unexpected end of the stream within a flow collection");
    }
    function readBlockSequence(state, nodeIndent, props) {
    	if (state.firstTabInLine !== -1 || state.input.charCodeAt(state.position) !== 45 || !isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) return false;
    	addSequenceEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    	while (state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) {
    		if (state.firstTabInLine !== -1) {
    			state.position = state.firstTabInLine;
    			throwError(state, "tab characters must not be used in indentation");
    		}
    		const entryLine = state.line;
    		state.position++;
    		const hadBreak = skipSeparationSpace(state, true) > 0;
    		if (state.firstTabInLine !== -1 && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
    		if (hadBreak && state.lineIndent <= nodeIndent) addEmptyScalarEvent(state);
    		else parseNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
    		skipSeparationSpace(state, true);
    		if (state.lineIndent < nodeIndent || state.position >= state.length) break;
    		if (state.lineIndent > nodeIndent) throwError(state, "bad indentation of a sequence entry");
    		if (state.line === entryLine && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
    	}
    	addPopEvent(state);
    	return true;
    }
    function readBlockMapping(state, nodeIndent, flowIndent, props) {
    	let atExplicitKey = false;
    	let detected = false;
    	let mappingOpened = false;
    	let pendingExplicitKey = false;
    	if (state.firstTabInLine !== -1) return false;
    	let ch = state.input.charCodeAt(state.position);
    	while (ch !== 0) {
    		if (!atExplicitKey && state.firstTabInLine !== -1) {
    			state.position = state.firstTabInLine;
    			throwError(state, "tab characters must not be used in indentation");
    		}
    		const following = state.input.charCodeAt(state.position + 1);
    		const entryLine = state.line;
    		if ((ch === 63 || ch === 58) && isWsOrEolOrEnd(following)) {
    			if (!mappingOpened) {
    				addMappingEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    				mappingOpened = true;
    			}
    			if (ch === 63) {
    				if (atExplicitKey) addEmptyScalarEvent(state);
    				detected = true;
    				atExplicitKey = true;
    			} else if (atExplicitKey) atExplicitKey = false;
    			else {
    				addEmptyScalarEvent(state);
    				detected = true;
    				atExplicitKey = false;
    			}
    			state.position += 1;
    			pendingExplicitKey = true;
    		} else {
    			if (atExplicitKey) {
    				addEmptyScalarEvent(state);
    				atExplicitKey = false;
    			}
    			const beforeKey = snapshotState(state);
    			if (!parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) break;
    			if (state.line === entryLine) {
    				ch = state.input.charCodeAt(state.position);
    				while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
    				if (ch === 58) {
    					ch = state.input.charCodeAt(++state.position);
    					if (!isWsOrEolOrEnd(ch)) throwError(state, "a whitespace character is expected after the key-value separator within a block mapping");
    					if (!mappingOpened) {
    						restoreState(state, beforeKey);
    						addMappingEvent(state, beforeKey.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    						mappingOpened = true;
    						parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true);
    						ch = state.input.charCodeAt(state.position);
    						while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
    						state.position++;
    					}
    					detected = true;
    					atExplicitKey = false;
    					pendingExplicitKey = false;
    				} else if (detected) throwError(state, "expected ':' after a mapping key");
    				else {
    					if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
    						restoreState(state, beforeKey);
    						return false;
    					}
    					return true;
    				}
    			} else if (detected) throwError(state, "can not read a block mapping entry; a multiline key may not be an implicit key");
    			else {
    				if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
    					restoreState(state, beforeKey);
    					return false;
    				}
    				return true;
    			}
    		}
    		if (parseNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, pendingExplicitKey)) pendingExplicitKey = false;
    		if (!atExplicitKey) {
    			if (pendingExplicitKey) {
    				addEmptyScalarEvent(state);
    				pendingExplicitKey = false;
    			}
    		}
    		skipSeparationSpace(state, true);
    		ch = state.input.charCodeAt(state.position);
    		if ((state.line === entryLine || state.lineIndent > nodeIndent) && ch !== 0) throwError(state, "bad indentation of a mapping entry");
    		else if (state.lineIndent < nodeIndent) break;
    	}
    	if (!detected) return false;
    	if (atExplicitKey) addEmptyScalarEvent(state);
    	if (mappingOpened) addPopEvent(state);
    	return true;
    }
    function parseNode(state, parentIndent, nodeContext, allowToSeek, allowCompact, allowPropertyMapping = true) {
    	if (state.depth >= state.maxDepth) throwError(state, `nesting exceeded maxDepth (${state.maxDepth})`);
    	state.depth++;
    	let indentStatus = 1;
    	let atNewLine = false;
    	let hasContent = false;
    	let propertyStart = null;
    	const props = emptyProperties();
    	let allowBlockScalars = nodeContext === CONTEXT_BLOCK_OUT || nodeContext === CONTEXT_BLOCK_IN;
    	let allowBlockCollections = allowBlockScalars;
    	const allowBlockStyles = allowBlockScalars;
    	if (allowToSeek && skipSeparationSpace(state, true)) {
    		atNewLine = true;
    		if (state.lineIndent > parentIndent) indentStatus = 1;
    		else if (state.lineIndent === parentIndent) indentStatus = 0;
    		else indentStatus = -1;
    	}
    	if (state.position === state.lineStart && testDocumentSeparator(state)) {
    		state.depth--;
    		return false;
    	}
    	if (indentStatus === 1) while (true) {
    		const ch = state.input.charCodeAt(state.position);
    		const propertyState = snapshotState(state);
    		if (atNewLine && indentStatus !== 1 && (ch === 33 || ch === 38)) break;
    		if (atNewLine && allowBlockStyles && (props.tagStart !== NO_RANGE$1 || props.anchorStart !== NO_RANGE$1) && (ch === 33 || ch === 38)) {
    			const fallbackState = snapshotState(state);
    			const flowIndent = parentIndent + 1;
    			if (readBlockMapping(state, state.position - state.lineStart, flowIndent, props) && state.events[fallbackState.eventsLength]?.type === 3) {
    				state.depth--;
    				return true;
    			}
    			restoreState(state, fallbackState);
    		}
    		if (atNewLine && (ch === 33 && props.tagStart !== NO_RANGE$1 || ch === 38 && props.anchorStart !== NO_RANGE$1)) break;
    		if (!readTagProperty(state, props, nodeContext === CONTEXT_FLOW_IN) && !readAnchorProperty(state, props)) break;
    		if (propertyStart === null) propertyStart = propertyState;
    		if (skipSeparationSpace(state, true)) {
    			atNewLine = true;
    			allowBlockCollections = allowBlockStyles;
    			if (state.lineIndent > parentIndent) indentStatus = 1;
    			else if (state.lineIndent === parentIndent) indentStatus = 0;
    			else indentStatus = -1;
    		} else allowBlockCollections = false;
    	}
    	if (allowBlockCollections) allowBlockCollections = atNewLine || allowCompact;
    	if (indentStatus === 1 || nodeContext === CONTEXT_BLOCK_OUT) {
    		const flowIndent = nodeContext === CONTEXT_FLOW_IN || nodeContext === CONTEXT_FLOW_OUT ? parentIndent : parentIndent + 1;
    		const blockIndent = state.position - state.lineStart;
    		if (indentStatus === 1) if (allowBlockCollections && (readBlockSequence(state, blockIndent, props) || readBlockMapping(state, blockIndent, flowIndent, props)) || readFlowCollection(state, flowIndent, props)) hasContent = true;
    		else {
    			const ch = state.input.charCodeAt(state.position);
    			if (propertyStart !== null && allowPropertyMapping && allowBlockStyles && !allowBlockCollections && ch !== 124 && ch !== 62) {
    				const fallbackState = snapshotState(state);
    				const propertyIndent = propertyStart.position - propertyStart.lineStart;
    				restoreState(state, propertyStart);
    				if (readBlockMapping(state, propertyIndent, flowIndent, emptyProperties()) && state.events[fallbackState.eventsLength]?.type === 3) hasContent = true;
    				else restoreState(state, fallbackState);
    			}
    			if (!hasContent && (allowBlockScalars && readBlockScalar(state, flowIndent, props) || readSingleQuotedScalar(state, flowIndent, props) || readDoubleQuotedScalar(state, flowIndent, props) || readAlias(state, props) || readPlainScalar(state, flowIndent, nodeContext, props))) hasContent = true;
    		}
    		else if (indentStatus === 0) hasContent = allowBlockCollections && readBlockSequence(state, blockIndent, props);
    	}
    	allowBlockScalars = allowBlockScalars && !hasContent;
    	if (!hasContent && (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1 || allowBlockScalars)) {
    		addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    		hasContent = true;
    	}
    	state.depth--;
    	return hasContent || props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1;
    }
    function readDirective(state) {
    	if (state.lineIndent > 0 || state.input.charCodeAt(state.position) !== 37) return false;
    	state.position++;
    	const nameStart = state.position;
    	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
    	const name = state.input.slice(nameStart, state.position);
    	const args = [];
    	if (name.length === 0) throwError(state, "directive name must not be less than one character in length");
    	while (state.input.charCodeAt(state.position) !== 0 && !isEol(state.input.charCodeAt(state.position))) {
    		while (isWhiteSpace(state.input.charCodeAt(state.position))) state.position++;
    		if (state.input.charCodeAt(state.position) === 35 || isEol(state.input.charCodeAt(state.position)) || state.input.charCodeAt(state.position) === 0) break;
    		const start = state.position;
    		while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
    		args.push(state.input.slice(start, state.position));
    	}
    	if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
    	if (name === "YAML") {
    		if (state.directives.some((directive) => directive.kind === "yaml")) throwError(state, "duplication of %YAML directive");
    		if (args.length !== 1) throwError(state, "YAML directive accepts exactly one argument");
    		const match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
    		if (match === null) throwError(state, "ill-formed argument of the YAML directive");
    		if (parseInt(match[1], 10) !== 1) throwError(state, "unacceptable YAML version of the document");
    		state.directives.push({
    			kind: "yaml",
    			version: args[0]
    		});
    	} else if (name === "TAG") {
    		if (args.length !== 2) throwError(state, "TAG directive accepts exactly two arguments");
    		const [handle, prefix] = args;
    		if (!PATTERN_TAG_HANDLE.test(handle)) throwError(state, "ill-formed tag handle (first argument) of the TAG directive");
    		if (HAS_OWN.call(state.tagHandlers, handle)) throwError(state, `there is a previously declared suffix for "${handle}" tag handle`);
    		if (!PATTERN_TAG_PREFIX.test(prefix)) throwError(state, "ill-formed tag prefix (second argument) of the TAG directive");
    		state.tagHandlers[handle] = prefix;
    		state.directives.push({
    			kind: "tag",
    			handle,
    			prefix
    		});
    	}
    	return true;
    }
    function readDocument(state) {
    	state.directives = [];
    	state.tagHandlers = Object.create(null);
    	let hasDirectives = false;
    	skipSeparationSpace(state, true);
    	while (readDirective(state)) {
    		hasDirectives = true;
    		skipSeparationSpace(state, true);
    	}
    	let explicitStart = false;
    	let explicitEnd = false;
    	let allowCompact = true;
    	if (state.lineIndent === 0 && state.input.charCodeAt(state.position) === 45 && state.input.charCodeAt(state.position + 1) === 45 && state.input.charCodeAt(state.position + 2) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 3))) {
    		explicitStart = true;
    		const markerLine = state.line;
    		state.position += 3;
    		skipSeparationSpace(state, true);
    		allowCompact = state.line > markerLine;
    	} else if (hasDirectives) throwError(state, "directives end mark is expected");
    	const documentEventIndex = state.events.length;
    	if (!explicitStart && state.position === state.lineStart && state.input.charCodeAt(state.position) === 46 && testDocumentSeparator(state)) {
    		state.position += 3;
    		skipSeparationSpace(state, true);
    		return;
    	}
    	addDocumentEvent(state, explicitStart, false);
    	if (!parseNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, allowCompact, allowCompact)) addEmptyScalarEvent(state);
    	skipSeparationSpace(state, true);
    	if (state.position === state.lineStart && testDocumentSeparator(state)) {
    		explicitEnd = state.input.charCodeAt(state.position) === 46;
    		if (explicitEnd) {
    			const markerLine = state.line;
    			state.position += 3;
    			skipSeparationSpace(state, true);
    			if (state.line === markerLine && state.position < state.length) throwError(state, "end of the stream or a document separator is expected");
    		}
    	}
    	const documentEvent = state.events[documentEventIndex];
    	if (documentEvent?.type === 1) documentEvent.explicitEnd = explicitEnd;
    	addPopEvent(state);
    	if (!explicitEnd && state.position < state.length && !(state.position === state.lineStart && testDocumentSeparator(state))) throwError(state, "end of the stream or a document separator is expected");
    }
    function parseEvents(input, options) {
    	const length = input.length;
    	const state = {
    		...DEFAULT_PARSER_OPTIONS,
    		...options,
    		input: `${input}\0`,
    		length,
    		position: 0,
    		line: 0,
    		lineStart: 0,
    		lineIndent: 0,
    		firstTabInLine: -1,
    		depth: 0,
    		directives: [],
    		tagHandlers: Object.create(null),
    		events: []
    	};
    	const nullpos = input.indexOf("\0");
    	if (nullpos !== -1) throwErrorAt(input, nullpos, "null byte is not allowed in input", state.filename);
    	if (state.input.charCodeAt(state.position) === 65279) state.position++;
    	while (state.position < state.length) {
    		skipSeparationSpace(state, true);
    		if (state.position >= state.length) break;
    		const documentStart = state.position;
    		readDocument(state);
    		if (state.position === documentStart)
     /* c8 ignore next */
    		throwError(state, "can not read a document");
    	}
    	return state.events;
    }
    //#endregion
    //#region src/load.ts
    var DEFAULT_LOAD_OPTIONS = {
    	...DEFAULT_PARSER_OPTIONS,
    	...DEFAULT_CONSTRUCTOR_OPTIONS
    };
    function loadDocuments(input, options = {}) {
    	const opts = {
    		...DEFAULT_LOAD_OPTIONS,
    		...options
    	};
    	const source = String(input);
    	const PARSER_OPT_KEYS = Object.keys(DEFAULT_PARSER_OPTIONS);
    	const CONSTRUCTOR_OPT_KEYS = Object.keys(DEFAULT_CONSTRUCTOR_OPTIONS);
    	return constructFromEvents(parseEvents(source, pick(opts, PARSER_OPT_KEYS)), {
    		...pick(opts, CONSTRUCTOR_OPT_KEYS),
    		source
    	});
    }
    function load(input, options) {
    	const documents = loadDocuments(input, options);
    	if (documents.length === 0) throw new YAMLException("expected a document, but the input is empty");
    	if (documents.length === 1) return documents[0];
    	throw new YAMLException("expected a single document in the stream, but found more");
    }
    //#endregion
    //#region src/dump.ts
    YAML11_SCHEMA.withTags({
    	...intYaml11Tag,
    	resolve: (source, isExplicit, tagName) => {
    		const result = intYaml11Tag.resolve(source, isExplicit, tagName);
    		return result === NOT_RESOLVED ? intCoreTag.resolve(source, isExplicit, tagName) : result;
    	}
    }, {
    	...floatYaml11Tag,
    	resolve: (source, isExplicit, tagName) => {
    		const result = floatYaml11Tag.resolve(source, isExplicit, tagName);
    		return result === NOT_RESOLVED ? floatCoreTag.resolve(source, isExplicit, tagName) : result;
    	}
    });

    var ParseYaml = function (ymlString) {
        var doc;
        try {
            doc = load(ymlString);
        } catch (e) {
            console.log(e);
        }
        return doc;
    };

    /* parser generated by jison 0.4.18 */
    /*
      Returns a Parser object of the following structure:

      Parser: {
        yy: {}
      }

      Parser.prototype: {
        yy: {},
        trace: function(),
        symbols_: {associative list: name ==> number},
        terminals_: {associative list: number ==> name},
        productions_: [...],
        performAction: function anonymous(yytext, yyleng, yylineno, yy, yystate, $$, _$),
        table: [...],
        defaultActions: {...},
        parseError: function(str, hash),
        parse: function(input),

        lexer: {
            EOF: 1,
            parseError: function(str, hash),
            setInput: function(input),
            input: function(),
            unput: function(str),
            more: function(),
            less: function(n),
            pastInput: function(),
            upcomingInput: function(),
            showPosition: function(),
            test_match: function(regex_match_array, rule_index),
            next: function(),
            lex: function(),
            begin: function(condition),
            popState: function(),
            _currentRules: function(),
            topState: function(),
            pushState: function(condition),

            options: {
                ranges: boolean           (optional: true ==> token location info will include a .range[] member)
                flex: boolean             (optional: true ==> flex-like lexing behaviour where the rules are tested exhaustively to find the longest match)
                backtrack_lexer: boolean  (optional: true ==> lexer regexes are tested in order and for each matching regex the action code is invoked; the lexer terminates the scan when a token is returned by the action code)
            },

            performAction: function(yy, yy_, $avoiding_name_collisions, YY_START),
            rules: [...],
            conditions: {associative list: name ==> set},
        }
      }


      token location info (@$, _$, etc.): {
        first_line: n,
        last_line: n,
        first_column: n,
        last_column: n,
        range: [start_number, end_number]       (where the numbers are indexes into the input string, regular zero-based)
      }


      the parseError function receives a 'hash' object with these members for lexer and parser errors: {
        text:        (matched text)
        token:       (the produced terminal token, if any)
        line:        (yylineno)
      }
      while parser (grammar) errors will also provide these members, i.e. parser errors deliver a superset of attributes: {
        loc:         (yylloc)
        expected:    (string describing the set of expected tokens)
        recoverable: (boolean: TRUE when the parser has a error recovery rule available for this particular error)
      }
    */
    var parser$1 = (function(){
    var o=function(k,v,o,l){for(o=o||{},l=k.length;l--;o[k[l]]=v);return o},$V0=[1,11],$V1=[1,3],$V2=[1,4],$V3=[1,5],$V4=[1,6],$V5=[1,8],$V6=[1,9],$V7=[1,10],$V8=[1,13],$V9=[1,14],$Va=[1,15],$Vb=[1,16],$Vc=[1,17],$Vd=[1,18],$Ve=[1,19],$Vf=[1,20],$Vg=[1,21],$Vh=[1,22],$Vi=[1,23],$Vj=[1,24],$Vk=[1,25],$Vl=[1,26],$Vm=[5,7,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,28,30],$Vn=[5,7,9,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,30],$Vo=[5,7,12,13,14,15,16,17,19,20,21,22,23,24,25,26,28,30],$Vp=[5,7,12,13,14,19,20,21,22,23,24,25,26,28,30],$Vq=[5,7,12,19,20,21,22,23,24,25,26,28,30],$Vr=[7,28];
    var parser = {trace: function trace () { },
    yy: {},
    symbols_: {"error":2,"expressions":3,"e":4,"EOF":5,"expression_list":6,",":7,"dot_name":8,".":9,"NAME":10,"[":11,"]":12,"+":13,"-":14,"*":15,"/":16,"%":17,"^":18,">":19,"<":20,"==":21,"!=":22,">=":23,"<=":24,"||":25,"&&":26,"(":27,")":28,"?":29,":":30,"true":31,"false":32,"QUOTED_STRING":33,"NUMBER":34,"HEXNUMBER":35,"$accept":0,"$end":1},
    terminals_: {2:"error",5:"EOF",7:",",9:".",10:"NAME",11:"[",12:"]",13:"+",14:"-",15:"*",16:"/",17:"%",18:"^",19:">",20:"<",21:"==",22:"!=",23:">=",24:"<=",25:"||",26:"&&",27:"(",28:")",29:"?",30:":",31:"true",32:"false",33:"QUOTED_STRING",34:"NUMBER",35:"HEXNUMBER"},
    productions_: [0,[3,2],[6,3],[6,1],[8,3],[8,4],[8,1],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,3],[4,2],[4,3],[4,7],[4,1],[4,1],[4,1],[4,3],[4,4],[4,1],[4,1],[4,1]],
    performAction: function anonymous(yytext, yyleng, yylineno, yy, yystate /* action[1] */, $$ /* vstack */, _$ /* lstack */) {
    /* this == yyval */

    var $0 = $$.length - 1;
    switch (yystate) {
    case 1:

                var result = $$[$0-1];
                if (typeof(result) === 'function') {
                    return result;
                } else {
                    return function(ctx) { return result; }
                }
    case 2: case 4:
     this.$ = $$[$0-2].concat([$$[$0]]); 
    break;
    case 3: case 6:
     this.$ = [$$[$0]]; 
    break;
    case 5:
     this.$ = $$[$0-3].concat([$$[$0-1]]); 
    break;
    case 7:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_add', [$$[$0-2], $$[$0]]); };
            
    break;
    case 8:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_subtract', [$$[$0-2], $$[$0]]); };
            
    break;
    case 9:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_multiply', [$$[$0-2], $$[$0]]); };
            
    break;
    case 10:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_divide', [$$[$0-2], $$[$0]]); };
            
    break;
    case 11:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_mod', [$$[$0-2], $$[$0]]); };
            
    break;
    case 12:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_pow', [$$[$0-2], $$[$0]]); };
            
    break;
    case 13:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_greaterThen', [$$[$0-2], $$[$0]]) == true; };
            
    break;
    case 14:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_lessThen', [$$[$0-2], $$[$0]]) == true; };
            
    break;
    case 15:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_equalTo', [$$[$0-2], $$[$0]]) == true; };
            
    break;
    case 16:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_equalTo', [$$[$0-2], $$[$0]]) == false; };
            
    break;
    case 17:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_lessThen', [$$[$0-2], $$[$0]]) == false; };
            
    break;
    case 18:

                this.$ = function(ctx) { return runBuildInMethod(yy.parser, ctx, '_greaterThen', [$$[$0-2], $$[$0]]) == false; };
            
    break;
    case 19:

                this.$ = function(ctx) {
                    var left = runFn($$[$0-2], ctx);
                    if (left) {
                        return true;
                    }
                    return runBuildInMethod(yy.parser, ctx, '_or', [left, $$[$0]]) == true;
                };
            
    break;
    case 20:

                this.$ = function(ctx) {
                    var left = runFn($$[$0-2], ctx);
                    if (!left) {
                        return false;
                    }
                    return runBuildInMethod(yy.parser, ctx, '_and', [left, $$[$0]]) == true;
                };
            
    break;
    case 21:

                this.$ = function(ctx) { return -runFn($$[$0], ctx); };
            
    break;
    case 22:

                this.$ = function(ctx) { return runFn($$[$0-1], ctx); };
            
    break;
    case 23:

                this.$ = function(ctx) { return runFn($$[$0-5], ctx)? runFn($$[$0-2], ctx) : runFn($$[$0], ctx); };
            
    break;
    case 24:
     this.$ = true; 
    break;
    case 25:
     this.$ = false; 
    break;
    case 26:
                
                this.$ = function(ctx) {
                    return yy.parser.getDotProperty(ctx, mapArgs($$[$0], ctx), 0); 
                };
            
    break;
    case 27:

                this.$ = function(ctx) { 
                    return runMethod(yy.parser, ctx, mapArgs($$[$0-2], ctx), undefined, true); 
                };
            
    break;
    case 28:

                this.$ = function(ctx) { 
                    return runMethod(yy.parser, ctx, mapArgs($$[$0-3], ctx), $$[$0-1], true); 
                };
            
    break;
    case 29:
     this.$ = parseQuotedString(yytext); 
    break;
    case 30:
     this.$ = Number(yytext); 
    break;
    case 31:
     this.$ = parseInt(yytext, 16); 
    break;
    }
    },
    table: [{3:1,4:2,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{1:[3]},{5:[1,12],13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl},{4:27,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:28,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},o($Vm,[2,24]),o($Vm,[2,25]),o($Vm,[2,26],{9:[1,30],11:[1,31],27:[1,29]}),o($Vm,[2,29]),o($Vm,[2,30]),o($Vm,[2,31]),o($Vn,[2,6]),{1:[2,1]},{4:32,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:33,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:34,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:35,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:36,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:37,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:38,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:39,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:40,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:41,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:42,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:43,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:44,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{4:45,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},o($Vo,[2,21],{18:$Vd}),{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl,28:[1,46]},{4:49,6:48,8:7,10:$V0,14:$V1,27:$V2,28:[1,47],31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},{10:[1,50]},{4:51,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},o($Vp,[2,7],{15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vp,[2,8],{15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vo,[2,9],{18:$Vd}),o($Vo,[2,10],{18:$Vd}),o($Vo,[2,11],{18:$Vd}),o($Vo,[2,12],{18:$Vd}),o($Vq,[2,13],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vq,[2,14],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vq,[2,15],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vq,[2,16],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vq,[2,17],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd}),o($Vq,[2,18],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd}),o([5,7,12,25,28,30],[2,19],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,26:$Vl}),o([5,7,12,25,26,28,30],[2,20],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj}),o($Vm,[2,22],{29:[1,52]}),o($Vm,[2,27]),{7:[1,54],28:[1,53]},o($Vr,[2,3],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl}),o($Vn,[2,4]),{12:[1,55],13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl},{4:56,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},o($Vm,[2,28]),{4:57,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},o($Vn,[2,5]),{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl,30:[1,58]},o($Vr,[2,2],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl}),{4:59,8:7,10:$V0,14:$V1,27:$V2,31:$V3,32:$V4,33:$V5,34:$V6,35:$V7},o([5,7,12,28,30],[2,23],{13:$V8,14:$V9,15:$Va,16:$Vb,17:$Vc,18:$Vd,19:$Ve,20:$Vf,21:$Vg,22:$Vh,23:$Vi,24:$Vj,25:$Vk,26:$Vl})],
    defaultActions: {12:[2,1]},
    parseError: function parseError (str, hash) {
        if (hash.recoverable) {
            this.trace(str);
        } else {
            var error = new Error(str);
            error.hash = hash;
            throw error;
        }
    },
    parse: function parse(input) {
        var self = this, stack = [0], vstack = [null], lstack = [], table = this.table, yytext = '', yylineno = 0, yyleng = 0, TERROR = 2, EOF = 1;
        var args = lstack.slice.call(arguments, 1);
        var lexer = Object.create(this.lexer);
        var sharedState = { yy: {} };
        for (var k in this.yy) {
            if (Object.prototype.hasOwnProperty.call(this.yy, k)) {
                sharedState.yy[k] = this.yy[k];
            }
        }
        lexer.setInput(input, sharedState.yy);
        sharedState.yy.lexer = lexer;
        sharedState.yy.parser = this;
        if (typeof lexer.yylloc == 'undefined') {
            lexer.yylloc = {};
        }
        var yyloc = lexer.yylloc;
        lstack.push(yyloc);
        var ranges = lexer.options && lexer.options.ranges;
        if (typeof sharedState.yy.parseError === 'function') {
            this.parseError = sharedState.yy.parseError;
        } else {
            this.parseError = Object.getPrototypeOf(this).parseError;
        }
        var lex = function () {
                var token;
                token = lexer.lex() || EOF;
                if (typeof token !== 'number') {
                    token = self.symbols_[token] || token;
                }
                return token;
            };
        var symbol, state, action, r, yyval = {}, p, len, newState, expected;
        while (true) {
            state = stack[stack.length - 1];
            if (this.defaultActions[state]) {
                action = this.defaultActions[state];
            } else {
                if (symbol === null || typeof symbol == 'undefined') {
                    symbol = lex();
                }
                action = table[state] && table[state][symbol];
            }
                        if (typeof action === 'undefined' || !action.length || !action[0]) {
                    var errStr = '';
                    expected = [];
                    for (p in table[state]) {
                        if (this.terminals_[p] && p > TERROR) {
                            expected.push('\'' + this.terminals_[p] + '\'');
                        }
                    }
                    if (lexer.showPosition) {
                        errStr = 'Parse error on line ' + (yylineno + 1) + ':\n' + lexer.showPosition() + '\nExpecting ' + expected.join(', ') + ', got \'' + (this.terminals_[symbol] || symbol) + '\'';
                    } else {
                        errStr = 'Parse error on line ' + (yylineno + 1) + ': Unexpected ' + (symbol == EOF ? 'end of input' : '\'' + (this.terminals_[symbol] || symbol) + '\'');
                    }
                    this.parseError(errStr, {
                        text: lexer.match,
                        token: this.terminals_[symbol] || symbol,
                        line: lexer.yylineno,
                        loc: yyloc,
                        expected: expected
                    });
                }
            if (action[0] instanceof Array && action.length > 1) {
                throw new Error('Parse Error: multiple actions possible at state: ' + state + ', token: ' + symbol);
            }
            switch (action[0]) {
            case 1:
                stack.push(symbol);
                vstack.push(lexer.yytext);
                lstack.push(lexer.yylloc);
                stack.push(action[1]);
                symbol = null;
                {
                    yyleng = lexer.yyleng;
                    yytext = lexer.yytext;
                    yylineno = lexer.yylineno;
                    yyloc = lexer.yylloc;
                }
                break;
            case 2:
                len = this.productions_[action[1]][1];
                yyval.$ = vstack[vstack.length - len];
                yyval._$ = {
                    first_line: lstack[lstack.length - (len || 1)].first_line,
                    last_line: lstack[lstack.length - 1].last_line,
                    first_column: lstack[lstack.length - (len || 1)].first_column,
                    last_column: lstack[lstack.length - 1].last_column
                };
                if (ranges) {
                    yyval._$.range = [
                        lstack[lstack.length - (len || 1)].range[0],
                        lstack[lstack.length - 1].range[1]
                    ];
                }
                r = this.performAction.apply(yyval, [
                    yytext,
                    yyleng,
                    yylineno,
                    sharedState.yy,
                    action[1],
                    vstack,
                    lstack
                ].concat(args));
                if (typeof r !== 'undefined') {
                    return r;
                }
                if (len) {
                    stack = stack.slice(0, -1 * len * 2);
                    vstack = vstack.slice(0, -1 * len);
                    lstack = lstack.slice(0, -1 * len);
                }
                stack.push(this.productions_[action[1]][0]);
                vstack.push(yyval.$);
                lstack.push(yyval._$);
                newState = table[stack[stack.length - 2]][stack[stack.length - 1]];
                stack.push(newState);
                break;
            case 3:
                return true;
            }
        }
        return true;
    }};

        function runFn(arg, ctx) {
            return (typeof(arg) === 'function')? arg(ctx) : arg;
        }

        function mapArgs(args, ctx) {
            if (args) {
                args = args.map(function(arg){ return runFn(arg, ctx); });
            }
            return args;
        }

        function isHex(value) {
            return /^[0-9A-Fa-f]+$/.test(value);
        }

        function parseQuotedString(text) {
            var result = '';
            var end = text.length - 1;
            for (var i = 1; i < end; i++) {
                var char = text.charAt(i);
                if (char !== '\\') {
                    result += char;
                    continue;
                }

                i++;
                if (i >= end) {
                    result += '\\';
                    break;
                }

                var escaped = text.charAt(i);
                switch (escaped) {
                    case 'n':
                        result += '\n';
                        break;
                    case 'r':
                        result += '\r';
                        break;
                    case 't':
                        result += '\t';
                        break;
                    case 'b':
                        result += '\b';
                        break;
                    case 'f':
                        result += '\f';
                        break;
                    case 'v':
                        result += '\v';
                        break;
                    case '0':
                        result += '\0';
                        break;
                    case 'x':
                        var hex = text.substr(i + 1, 2);
                        if ((hex.length === 2) && isHex(hex)) {
                            result += String.fromCharCode(parseInt(hex, 16));
                            i += 2;
                        } else {
                            result += escaped;
                        }
                        break;
                    case 'u':
                        if (text.charAt(i + 1) === '{') {
                            var closeIndex = text.indexOf('}', i + 2);
                            if ((closeIndex !== -1) && (closeIndex < end)) {
                                var codePoint = text.substring(i + 2, closeIndex);
                                if ((codePoint !== '') && isHex(codePoint)) {
                                    var codePointValue = parseInt(codePoint, 16);
                                    if (codePointValue <= 0x10ffff) {
                                        result += String.fromCodePoint(codePointValue);
                                        i = closeIndex;
                                        break;
                                    }
                                }
                            }
                        }

                        var unicode = text.substr(i + 1, 4);
                        if ((unicode.length === 4) && isHex(unicode)) {
                            result += String.fromCharCode(parseInt(unicode, 16));
                            i += 4;
                        } else {
                            result += escaped;
                        }
                        break;
                    default:
                        result += escaped;
                        break;
                }
            }

            return result;
        }

        function runBuildInMethod(self, ctx, name, args) {
            var callback = self[name];
            return callback.apply(self, mapArgs(args, ctx));
        }

        function getDefaultHandler(self, ctx) {
            var callback, scope;
            if (
                (ctx != null) &&
                ((typeof(ctx) === 'object') || (typeof(ctx) === 'function')) &&
                (
                    self.safeMode ?
                    Object.prototype.hasOwnProperty.call(ctx, 'defaultHandler') :
                    ('defaultHandler' in ctx)
                )
            ) {
                callback = ctx.defaultHandler;
                if (callback != null) {
                    scope = ctx;
                }
            }

            if (callback == null) {
                callback = self.defaultHandler;
                scope = self;
            }

            return {
                callback: callback,
                scope: scope
            };
        }

        function runMethod(self, ctx, name, args, dotMode) {
            var names;
            if (typeof(name) === 'string') {
                if (dotMode) {
                    names = name.split('.');
                } else {
                    names = [name];
                }
            } else {
                names = name;
            }

            var methodName = names.join('.');
            var methodArgs = mapArgs(args, ctx) || [];
            var callback, scope;
            if (names.length > 1) {
                var callbackName = names[names.length - 1];
                if (self.safeMode) {
                    scope = self.getContextDotProperty(ctx, names.slice(0, -1));
                } else {
                    scope = self.getDotProperty(ctx, names.slice(0, -1));
                }
                callback = self.getMethodProperty(scope, callbackName);
            } else {
                callback = self.getProperty(ctx, names[0]);
                scope = self;
            }

            if (callback == null) {
                callback = self.getFunction(methodName);
                scope = self;
            }

            if (callback == null) {
                var defaultHandler = getDefaultHandler(self, ctx);
                callback = defaultHandler.callback;
                scope = defaultHandler.scope;
                return callback.call(scope, methodName, methodArgs, ctx);
            }

            if (self.safeMode && (typeof(callback) !== 'function')) {
                throw new Error('Invalid method: ' + methodName);
            }

            return callback.apply(scope, methodArgs);
        }
    /* generated by jison-lex 0.3.4 */
    var lexer = (function(){
    var lexer = ({

    EOF:1,

    parseError:function parseError(str, hash) {
            if (this.yy.parser) {
                this.yy.parser.parseError(str, hash);
            } else {
                throw new Error(str);
            }
        },

    // resets the lexer, sets new input
    setInput:function (input, yy) {
            this.yy = yy || this.yy || {};
            this._input = input;
            this._more = this._backtrack = this.done = false;
            this.yylineno = this.yyleng = 0;
            this.yytext = this.matched = this.match = '';
            this.conditionStack = ['INITIAL'];
            this.yylloc = {
                first_line: 1,
                first_column: 0,
                last_line: 1,
                last_column: 0
            };
            if (this.options.ranges) {
                this.yylloc.range = [0,0];
            }
            this.offset = 0;
            return this;
        },

    // consumes and returns one char from the input
    input:function () {
            var ch = this._input[0];
            this.yytext += ch;
            this.yyleng++;
            this.offset++;
            this.match += ch;
            this.matched += ch;
            var lines = ch.match(/(?:\r\n?|\n).*/g);
            if (lines) {
                this.yylineno++;
                this.yylloc.last_line++;
            } else {
                this.yylloc.last_column++;
            }
            if (this.options.ranges) {
                this.yylloc.range[1]++;
            }

            this._input = this._input.slice(1);
            return ch;
        },

    // unshifts one char (or a string) into the input
    unput:function (ch) {
            var len = ch.length;
            var lines = ch.split(/(?:\r\n?|\n)/g);

            this._input = ch + this._input;
            this.yytext = this.yytext.substr(0, this.yytext.length - len);
            //this.yyleng -= len;
            this.offset -= len;
            var oldLines = this.match.split(/(?:\r\n?|\n)/g);
            this.match = this.match.substr(0, this.match.length - 1);
            this.matched = this.matched.substr(0, this.matched.length - 1);

            if (lines.length - 1) {
                this.yylineno -= lines.length - 1;
            }
            var r = this.yylloc.range;

            this.yylloc = {
                first_line: this.yylloc.first_line,
                last_line: this.yylineno + 1,
                first_column: this.yylloc.first_column,
                last_column: lines ?
                    (lines.length === oldLines.length ? this.yylloc.first_column : 0)
                     + oldLines[oldLines.length - lines.length].length - lines[0].length :
                  this.yylloc.first_column - len
            };

            if (this.options.ranges) {
                this.yylloc.range = [r[0], r[0] + this.yyleng - len];
            }
            this.yyleng = this.yytext.length;
            return this;
        },

    // When called from action, caches matched text and appends it on next action
    more:function () {
            this._more = true;
            return this;
        },

    // When called from action, signals the lexer that this rule fails to match the input, so the next matching rule (regex) should be tested instead.
    reject:function () {
            if (this.options.backtrack_lexer) {
                this._backtrack = true;
            } else {
                return this.parseError('Lexical error on line ' + (this.yylineno + 1) + '. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).\n' + this.showPosition(), {
                    text: "",
                    token: null,
                    line: this.yylineno
                });

            }
            return this;
        },

    // retain first n characters of the match
    less:function (n) {
            this.unput(this.match.slice(n));
        },

    // displays already matched input, i.e. for error messages
    pastInput:function () {
            var past = this.matched.substr(0, this.matched.length - this.match.length);
            return (past.length > 20 ? '...':'') + past.substr(-20).replace(/\n/g, "");
        },

    // displays upcoming input, i.e. for error messages
    upcomingInput:function () {
            var next = this.match;
            if (next.length < 20) {
                next += this._input.substr(0, 20-next.length);
            }
            return (next.substr(0,20) + (next.length > 20 ? '...' : '')).replace(/\n/g, "");
        },

    // displays the character position where the lexing error occurred, i.e. for error messages
    showPosition:function () {
            var pre = this.pastInput();
            var c = new Array(pre.length + 1).join("-");
            return pre + this.upcomingInput() + "\n" + c + "^";
        },

    // test the lexed token: return FALSE when not a match, otherwise return token
    test_match:function(match, indexed_rule) {
            var token,
                lines,
                backup;

            if (this.options.backtrack_lexer) {
                // save context
                backup = {
                    yylineno: this.yylineno,
                    yylloc: {
                        first_line: this.yylloc.first_line,
                        last_line: this.last_line,
                        first_column: this.yylloc.first_column,
                        last_column: this.yylloc.last_column
                    },
                    yytext: this.yytext,
                    match: this.match,
                    matches: this.matches,
                    matched: this.matched,
                    yyleng: this.yyleng,
                    offset: this.offset,
                    _more: this._more,
                    _input: this._input,
                    yy: this.yy,
                    conditionStack: this.conditionStack.slice(0),
                    done: this.done
                };
                if (this.options.ranges) {
                    backup.yylloc.range = this.yylloc.range.slice(0);
                }
            }

            lines = match[0].match(/(?:\r\n?|\n).*/g);
            if (lines) {
                this.yylineno += lines.length;
            }
            this.yylloc = {
                first_line: this.yylloc.last_line,
                last_line: this.yylineno + 1,
                first_column: this.yylloc.last_column,
                last_column: lines ?
                             lines[lines.length - 1].length - lines[lines.length - 1].match(/\r?\n?/)[0].length :
                             this.yylloc.last_column + match[0].length
            };
            this.yytext += match[0];
            this.match += match[0];
            this.matches = match;
            this.yyleng = this.yytext.length;
            if (this.options.ranges) {
                this.yylloc.range = [this.offset, this.offset += this.yyleng];
            }
            this._more = false;
            this._backtrack = false;
            this._input = this._input.slice(match[0].length);
            this.matched += match[0];
            token = this.performAction.call(this, this.yy, this, indexed_rule, this.conditionStack[this.conditionStack.length - 1]);
            if (this.done && this._input) {
                this.done = false;
            }
            if (token) {
                return token;
            } else if (this._backtrack) {
                // recover context
                for (var k in backup) {
                    this[k] = backup[k];
                }
                return false; // rule action called reject() implying the next rule should be tested instead.
            }
            return false;
        },

    // return next match in input
    next:function () {
            if (this.done) {
                return this.EOF;
            }
            if (!this._input) {
                this.done = true;
            }

            var token,
                match,
                tempMatch,
                index;
            if (!this._more) {
                this.yytext = '';
                this.match = '';
            }
            var rules = this._currentRules();
            for (var i = 0; i < rules.length; i++) {
                tempMatch = this._input.match(this.rules[rules[i]]);
                if (tempMatch && (!match || tempMatch[0].length > match[0].length)) {
                    match = tempMatch;
                    index = i;
                    if (this.options.backtrack_lexer) {
                        token = this.test_match(tempMatch, rules[i]);
                        if (token !== false) {
                            return token;
                        } else if (this._backtrack) {
                            match = false;
                            continue; // rule action called reject() implying a rule MISmatch.
                        } else {
                            // else: this is a lexer rule which consumes input without producing a token (e.g. whitespace)
                            return false;
                        }
                    } else if (!this.options.flex) {
                        break;
                    }
                }
            }
            if (match) {
                token = this.test_match(match, rules[index]);
                if (token !== false) {
                    return token;
                }
                // else: this is a lexer rule which consumes input without producing a token (e.g. whitespace)
                return false;
            }
            if (this._input === "") {
                return this.EOF;
            } else {
                return this.parseError('Lexical error on line ' + (this.yylineno + 1) + '. Unrecognized text.\n' + this.showPosition(), {
                    text: "",
                    token: null,
                    line: this.yylineno
                });
            }
        },

    // return next match that has a token
    lex:function lex () {
            var r = this.next();
            if (r) {
                return r;
            } else {
                return this.lex();
            }
        },

    // activates a new lexer condition state (pushes the new lexer condition state onto the condition stack)
    begin:function begin (condition) {
            this.conditionStack.push(condition);
        },

    // pop the previously active lexer condition state off the condition stack
    popState:function popState () {
            var n = this.conditionStack.length - 1;
            if (n > 0) {
                return this.conditionStack.pop();
            } else {
                return this.conditionStack[0];
            }
        },

    // produce the lexer rule set which is active for the currently active lexer condition state
    _currentRules:function _currentRules () {
            if (this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1]) {
                return this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules;
            } else {
                return this.conditions["INITIAL"].rules;
            }
        },

    // return the currently active lexer condition state; when an index argument is provided it produces the N-th previous condition state, if available
    topState:function topState (n) {
            n = this.conditionStack.length - 1 - Math.abs(n || 0);
            if (n >= 0) {
                return this.conditionStack[n];
            } else {
                return "INITIAL";
            }
        },

    // alias for begin(condition)
    pushState:function pushState (condition) {
            this.begin(condition);
        },

    // return the number of states currently on the stack
    stateStackSize:function stateStackSize() {
            return this.conditionStack.length;
        },
    options: {},
    performAction: function anonymous(yy,yy_,$avoiding_name_collisions,YY_START) {
    switch($avoiding_name_collisions) {
    case 0:/* skip whitespace */
    break;
    case 1:return 34
    case 2:return 35
    case 3:return 15
    case 4:return 16
    case 5:return 14
    case 6:return 13
    case 7:return 18
    case 8:return 17
    case 9:return ">="
    case 10:return "<="
    case 11:return 19
    case 12:return 20
    case 13:return "=="
    case 14:return "!="
    case 15:return "||"
    case 16:return "&&"
    case 17:return "?"
    case 18:return ":"
    case 19:return 27
    case 20:return 28
    case 21:return 11
    case 22:return 12
    case 23:return 7
    case 24:return 9
    case 25:return 31
    case 26:return 32
    case 27:return 10
    case 28:return 33
    case 29:return 5
    case 30:return 'INVALID'
    }
    },
    rules: [/^(?:\s+)/,/^(?:[0-9]+(\.[0-9]+)?\b)/,/^(?:\b0x[0-9A-Fa-f]+\b)/,/^(?:\*)/,/^(?:\/)/,/^(?:-)/,/^(?:\+)/,/^(?:\^)/,/^(?:%)/,/^(?:>=)/,/^(?:<=)/,/^(?:>)/,/^(?:<)/,/^(?:==)/,/^(?:!=)/,/^(?:\|\|)/,/^(?:&&)/,/^(?:\?)/,/^(?::)/,/^(?:\()/,/^(?:\))/,/^(?:\[)/,/^(?:\])/,/^(?:,)/,/^(?:\.)/,/^(?:true\b)/,/^(?:false\b)/,/^(?:[^\s\*\/\-\+\^\%\>\=\<\!\|\&\?\:\(\)\[\]\,\.\"\']+)/,/^(?:"(\\.|[^\"\\])*"|'(\\.|[^\'\\])*')/,/^(?:$)/,/^(?:.)/],
    conditions: {"INITIAL":{"rules":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"inclusive":true}}
    });
    return lexer;
    })();
    parser.lexer = lexer;
    function Parser () {
      this.yy = {};
    }
    Parser.prototype = parser;parser.Parser = Parser;
    return new Parser;
    })();
    parser$1.Parser;

    const UnsafePropertyNames = {
        __proto__: true,
        prototype: true,
        constructor: true
    };

    var IsUnsafePropertyName = function (key) {
        return (typeof (key) === 'string') && UnsafePropertyNames[key];
    };

    var IsObjectLike = function (value) {
        var valueType = typeof (value);
        return value !== null && (valueType === 'object' || valueType === 'function');
    };

    var HasOwn = function (context, key) {
        return Object.prototype.hasOwnProperty.call(context, key);
    };

    var HasProperty = function (context, key, safeMode) {
        if (safeMode) {
            if (IsUnsafePropertyName(key)) {
                throw new Error('Unsafe property access: ' + key);
            }
            return HasOwn(context, key);
        } else {
            return key in context;
        }
    };

    var GetProperty = function (context, key, defaultValue, dotMode, safeMode) {
        if (dotMode === undefined) {
            dotMode = true;
        }
        if (safeMode === undefined) {
            safeMode = false;
        }

        if (!IsObjectLike(context)) {
            return defaultValue;
        } else if (!Array.isArray(key) && HasProperty(context, key, safeMode)) {
            return context[key];
        } else if (dotMode &&
            (Array.isArray(key) || ((typeof (key) === 'string') && (key.indexOf('.') !== -1)))
        ) {
            var keys = (Array.isArray(key)) ? key : key.split('.');
            var value = context;
            //  Use for loop here so we can break early
            for (var i = 0; i < keys.length; i++) {
                var key = keys[i];
                if (!IsObjectLike(value)) {
                    value = defaultValue;
                    break;
                } else if (HasProperty(value, key, safeMode)) {
                    value = value[key];
                }
                else {
                    value = defaultValue;
                    break;
                }
            }

            return value;
        } else {
            return defaultValue;
        }
    };

    var DefaultFunctions = {
        round: Math.round,
        floor: Math.floor,
        ceil: Math.ceil,
        abs: Math.abs,
        min: Math.min,
        max: Math.max,
        clamp(value, min, max) {
            return Math.min(Math.max(value, min), max);
        },
    };

    const MISSING = {};

    class FormulaParser extends parser$1.Parser {
        constructor(config) {
            super();

            this.functions = Object.create(null);
            this.values = Object.create(null);
            this.cacheExpressions = false;
            this.expressionCache = Object.create(null);
            this.safeMode = false;

            if (typeof (config) === 'boolean') {
                config = {
                    safeMode: config
                };
            }

            this.setSafeMode(GetProperty(config, 'safeMode', false));

            this.setFunctions(DefaultFunctions);

            var functions = GetProperty(config, 'functions', undefined);
            if (functions) {
                this.setFunctions(functions);
            }

            var values = GetProperty(config, 'values', undefined);
            if (values) {
                this.setValues(values);
            }

            var defaultHandler = GetProperty(config, 'defaultHandler', undefined);
            if (defaultHandler !== undefined) {
                this.defaultHandler = defaultHandler;
            }

            var defaultValueHandler = GetProperty(config, 'defaultValueHandler', undefined);
            if (defaultValueHandler !== undefined) {
                this.defaultValueHandler = defaultValueHandler;
            }

            this.setCacheEnable(GetProperty(config, 'cache', false));

        }

        getProperty(context, name, defaultValue) {
            var value = GetProperty(context, name, MISSING, false, this.safeMode);
            if (value !== MISSING) {
                return value;
            }

            value = this.getValue(name, MISSING);
            if (value !== MISSING) {
                return value;
            }

            if (!this.safeMode) {
                value = GetProperty(this, name, MISSING, false);
                if (value !== MISSING) {
                    return value;
                }
            }

            return defaultValue;
        }

        getDotProperty(context, name, defaultValue) {
            var value = GetProperty(context, name, MISSING, true, this.safeMode);
            if (value !== MISSING) {
                return value;
            }

            value = this.getValue(name, MISSING);
            if (value !== MISSING) {
                return value;
            }

            if (!this.safeMode) {
                value = GetProperty(this, name, MISSING, true);
                if (value !== MISSING) {
                    return value;
                }
            }

            return this.runDefaultValueHandler(context, name, defaultValue);
        }

        getContextDotProperty(context, name, defaultValue) {
            return GetProperty(context, name, defaultValue, true, this.safeMode);
        }

        static GetProperty(context, key, defaultValue, dotMode, safeMode) {
            return GetProperty(context, key, defaultValue, dotMode, safeMode);
        }

        getPath(name) {
            return Array.isArray(name) ? name.slice() : ((typeof (name) === 'string') ? name.split('.') : [name]);
        }

        getPathName(name) {
            return this.getPath(name).join('.');
        }

        setSafeMode(enable) {
            if (enable === undefined) {
                enable = true;
            }
            this.safeMode = enable;
            return this;
        }

        isUnsafePropertyName(name) {
            return IsUnsafePropertyName(name);
        }

        checkSafeName(name) {
            if (this.safeMode && IsUnsafePropertyName(name)) {
                throw new Error('Unsafe property access: ' + name);
            }
        }

        checkSafePath(path) {
            if (!this.safeMode) {
                return;
            }

            if (Array.isArray(path)) {
                for (var i = 0; i < path.length; i++) {
                    this.checkSafeName(path[i]);
                }
            } else if (typeof (path) === 'string') {
                var names = path.split('.');
                for (var j = 0; j < names.length; j++) {
                    this.checkSafeName(names[j]);
                }
            } else {
                this.checkSafeName(path);
            }
        }

        getMethodProperty(scope, name) {
            if (scope == null) {
                return undefined;
            }

            this.checkSafeName(name);

            if (this.safeMode &&
                !Object.prototype.hasOwnProperty.call(scope, name)
            ) {
                return undefined;
            } else if (!this.safeMode && !(name in scope)) {
                return undefined;
            }

            return scope[name];
        }

        setFunction(name, callback) {
            this.checkSafePath(name);
            if (typeof (callback) !== 'function') {
                throw new Error('Invalid function: ' + name);
            }
            this.functions[name] = callback;
            return this;
        }

        setFunctions(functions) {
            for (var name in functions) {
                if (Object.prototype.hasOwnProperty.call(functions, name)) {
                    this.setFunction(name, functions[name]);
                }
            }
            return this;
        }

        getFunction(name) {
            this.checkSafePath(name);
            return this.functions[name];
        }

        removeFunction(name) {
            this.checkSafePath(name);
            delete this.functions[name];
            return this;
        }

        clearFunctions() {
            this.functions = Object.create(null);
            return this;
        }

        setValue(name, value) {
            this.checkSafePath(name);
            this.values[name] = value;
            return this;
        }

        setValues(values) {
            for (var name in values) {
                if (Object.prototype.hasOwnProperty.call(values, name)) {
                    this.setValue(name, values[name]);
                }
            }
            return this;
        }

        getValue(name, defaultValue) {
            this.checkSafePath(name);

            var nameString = this.getPathName(name);
            if (Object.prototype.hasOwnProperty.call(this.values, nameString)) {
                return this.values[nameString];
            }

            var value = GetProperty(this.values, this.getPath(name), MISSING, true, this.safeMode);
            return (value === MISSING) ? defaultValue : value;
        }

        removeValue(name) {
            this.checkSafePath(name);
            delete this.values[this.getPathName(name)];
            return this;
        }

        clearValues() {
            this.values = Object.create(null);
            return this;
        }

        setCacheEnable(enable) {
            if (enable === undefined) {
                enable = true;
            }
            this.cacheExpressions = enable;
            return this;
        }

        clearCache() {
            this.expressionCache = Object.create(null);
            return this;
        }

        getDefaultValueHandler(context) {
            var callback, scope;
            if (
                (context != null) &&
                ((typeof (context) === 'object') || (typeof (context) === 'function')) &&
                (
                    this.safeMode ?
                        Object.prototype.hasOwnProperty.call(context, 'defaultValueHandler') :
                        ('defaultValueHandler' in context)
                )
            ) {
                callback = context.defaultValueHandler;
                if (callback != null) {
                    scope = context;
                }
            }

            if (callback == null) {
                callback = this.defaultValueHandler;
                scope = this;
            }

            return {
                callback: callback,
                scope: scope
            };
        }

        runDefaultValueHandler(context, name, defaultValue) {
            var defaultValueHandler = this.getDefaultValueHandler(context);
            var path = Array.isArray(name) ? name.slice() : ((typeof (name) === 'string') ? name.split('.') : [name]);
            var nameString = path.join('.');

            if (defaultValueHandler.callback == null) {
                return defaultValue;
            }

            return defaultValueHandler.callback.call(defaultValueHandler.scope, nameString, context, path);
        }

        _add(a, b) {
            return a + b;
        }

        _subtract(a, b) {
            return a - b;
        }

        _multiply(a, b) {
            return a * b;
        }

        _divide(a, b) {
            return a / b;
        }

        _mod(a, b) {
            return a % b;
        }

        _pow(a, b) {
            return Math.pow(a, b);
        }

        _greaterThen(a, b) {
            return a > b;
        }

        _lessThen(a, b) {
            return a < b;
        }

        _equalTo(a, b) {
            return a == b;
        }

        _or(a, b) {
            return a || b;
        }

        _and(a, b) {
            return a && b;
        }

        defaultHandler(name, args, context) {
            return 0;
        }

        defaultValueHandler(name, context, path) {
            return 0;
        }

        compile(input, config) {
            var cache = this.cacheExpressions;
            if (config && (config.cache !== undefined)) {
                cache = config.cache;
            }

            if (!cache) {
                return this.parse(input);
            }

            if (!Object.prototype.hasOwnProperty.call(this.expressionCache, input)) {
                this.expressionCache[input] = this.parse(input);
            }
            return this.expressionCache[input];
        }

        exec(input, data, config) {
            if (typeof (input) === 'string') {
                input = this.compile(input, config);
            }
            return input(data);
        }
    }

    var parser = new FormulaParser();
    var Compile = function(expression) {
        return parser.compile(expression);
    };

    class Achievements extends Achievements$1 {
        loadYML(ymlString) {
            this.clear();

            var doc = ParseYaml(ymlString);
            if (!doc) {
                return this;
            }

            for (var levelName in doc) {
                var levelAchevements = doc[levelName];
                for (var achievementName in levelAchevements) {
                    this.add(levelName, achievementName, Compile(levelAchevements[achievementName]));
                }
            }

            return this;
        }
    }

    class AchievementsPlugin extends phaser.Plugins.BasePlugin {
        constructor(pluginManager) {
            super(pluginManager);
        }

        start() {
            var eventEmitter = this.game.events;
            eventEmitter.on('destroy', this.destroy, this);
        }

        add() {
            return new Achievements();
        }
    }

    return AchievementsPlugin;

}));
