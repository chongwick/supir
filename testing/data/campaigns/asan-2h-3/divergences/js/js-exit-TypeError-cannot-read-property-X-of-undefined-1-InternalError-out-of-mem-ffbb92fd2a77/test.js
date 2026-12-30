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
function __missing() {
    return null;
}
var v3 = null;
var v4 = null;
function* g() {
    var v241 = (2 ** 25);
    var v243 = (v241 * 5);
    var v244 = "A".repeat(v243);
    var v245 = ({});
    var v251 = v245[v244];
    var v288 = 0;
}
var v83 = (v84) => {
    var v85 = (String("\ud83d\ude00") + String(0.0));
};
v3 = 0;
v4 = 0;
try {
    var v209 = "{:10.1b}";
}
catch (__e206) {
if ((typeof RangeError === "function" && __e206 instanceof RangeError)) {
    var v211 = __e206;
}
else {
    throw __e206;
}
}
var v12 = 0;
var C = class C {
    *method(v14) {
        var v15 = null;
        var v16 = ([v15] = v14);
        var v289 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v290 = (typeof v289?.keys === "function" ? v289.keys() : null);
        var v291 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v290 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("\u0130\u0131\xdf"));
        };
        var v47 = (typeof v291?.forEach === "function" ? v291.forEach(v44) : null);
        if (v47) {
            v15 = g();
        }
        var v21 = null;
        var v22 = ([v21] = v15);
        var v24 = __assert(v3, 2);
        var v26 = __assert(v4, 0);
        v12 = (v12 + 1);
    }
};
var v29 = (new C());
var v30 = [];
var v31 = v29.method(v30);
var v32 = v31.next();
var v34 = __assert(v12, 1);
