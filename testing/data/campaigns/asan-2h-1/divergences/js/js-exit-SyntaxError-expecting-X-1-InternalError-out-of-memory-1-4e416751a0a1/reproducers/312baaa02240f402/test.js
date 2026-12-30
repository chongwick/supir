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
var v26 = null;
var C = class C {
    static *method(v217) {
        var v219 = (v217 == null);
        if (v219) {
            var v211 = function* () {
                var v231 = null;
                var v232 = null;
                var v233 = (v231 !== v232);
                if (v233) {
                    var v236 = ("bad value: " % v231);
                    var v237 = (new Error(v236));
                    throw v237;
                }
                var v212 = (new Error());
                throw v212;
            };
            var v214 = v211();
            v217 = v214;
        }
        var v222 = null;
        var v223 = null;
        var v224 = ([v26, ...v223] = v217);
    }
};
function callee() {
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
    v26 = v18(v25);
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
    v43 = v47;
}
var v49 = RangeError;
var v50 = __instanceof(v43, v49);
var v51 = (!v50);
if (v51) {
    var v55 = (String("Expected RangeError, got ") + String(v43));
    var v56 = (new Error(v55));
    throw v56;
}
