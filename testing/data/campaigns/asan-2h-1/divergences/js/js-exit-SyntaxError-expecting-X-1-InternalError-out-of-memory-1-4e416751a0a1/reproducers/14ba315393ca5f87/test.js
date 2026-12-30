if (typeof console === "undefined") {
    globalThis.console = { log: typeof print === "function" ? print : function () {} };
}
function __assert(actual, expected) {
    try {
        if (arguments.length < 2) {
            return !!actual;
        }
        return Object.is(actual, expected) || actual == expected;
    } catch (error) {
        return false;
    }
}
function __instanceof(value, cls) {
    try {
        return typeof cls === "function" && value instanceof cls;
    } catch (error) {
        return false;
    }
}
function __clone(value) {
    try {
        if (Array.isArray(value)) {
            return value.slice();
        }
        if (value instanceof Map || value instanceof Set) {
            return new value.constructor(value);
        }
        if (typeof value === "object" && value !== null) {
            return Object.assign(Object.create(Object.getPrototypeOf(value)), value);
        }
    } catch (error) {
        return value;
    }
    return value;
}
var C = class C {
    static *method(v217) {
        var v10 = Array(1024);
        if (v10) {
            var v211 = function* () {
                var v212 = (new Error());
                throw v212;
            };
            var v214 = v211();
            v217 = v214;
        }
        var v222 = null;
        var v223 = null;
        var v224 = ([v222, ...v223] = v217);
    }
};
function allModes_297(v298) {
    var v299 = "";
    var v321 = function () {
        var v320 = C_312;
        var v322 = v320.method();
    };
    for (var v301 in v321) {
        var v302 = v298[v301];
        var v303 = (v301 + v302);
        v299 += v303;
    }
    return v299;
}
var C_312 = class C_312 {
    static *method(v314) {
        var v256 = Array(1024);
        if (v256) {
            var v308 = function* () {
                var v309 = (new Error());
                throw v309;
            };
            var v311 = v308();
            v314 = v311;
        }
        var v317 = null;
        var v318 = null;
        var v319 = ([v317, ...v318] = v314);
    }
};
function callee() {
    var v256 = Array(1024);
    var v258 = v256.fill("...a");
    var v260 = v258.join(", ");
    var v261 = (String("return callee(") + String(v260));
    var v263 = (String(v261) + String(");"));
    var v264 = (new Function("a", v263));
    var v275 = (1 << 22);
    var v276 = Array(v275);
    var v278 = v276.fill("\"x\"");
    var v307 = allModes_297(null);
    var v279 = v278.join(v307);
    var v280 = (String("return [") + String(v279));
    var v282 = (String(v280) + String("];"));
    var v283 = (new Function(v282));
    var v284 = v283();
    try {
        var v287 = v264(v284);
    }
    catch (__e286) {
        var v289 = __e286;
        var v230 = function () {
            var v234 = [1, 2, 3];
            for (var v236 of v234) {
                var v237 = (v236++);
            }
        };
        var v285 = v230;
    }
    var v2 = arguments;
    var v3 = v2.length;
    return v3;
}
var v10 = Array(1024);
var v12 = v10.fill("...a");
var v14 = v12.join(", ");
var v15 = (String("return callee(") + String(v14));
var v17 = (String(v15) + String(");"));
var v18 = (new Function("a", v17));
var v21 = 0;
for (; (v21 < 1000); (++v21)) {
    var v25 = [];
    var v26 = v18(v25);
}
var v32 = (1 << 22);
var v33 = Array(v32);
var v35 = v33.fill("\"x\"");
function allModes(v68) {
    var v69 = "";
    var v227 = function () {
        var v225 = C;
        var v228 = v225.method();
    };
    for (var v71 in v227) {
        var v72 = v68[v71];
        var v73 = (v71 + v72);
        v69 += v73;
    }
    return v69;
}
var v180 = allModes(null);
var v37 = v35.join(v180);
var v38 = (String("return [") + String(v37));
var v40 = (String(v38) + String("];"));
var v41 = (new Function(v40));
var v42 = v41();
var v43 = null;
try {
    var v45 = v18(v42);
}
catch (__e44) {
    var v47 = __e44;
    var v230 = function () {
        var v234 = [1, 2, 3];
        for (var v236 of v234) {
            var v237 = (v236++);
        }
    };
    v43 = v230;
}
var v49 = RangeError;
var v50 = __instanceof(v43, v49);
var v51 = (!v50);
if (v51) {
    var v241 = x;
    var v242 = (true || v241);
    var v56 = (new Error(v242));
    throw v56;
}
