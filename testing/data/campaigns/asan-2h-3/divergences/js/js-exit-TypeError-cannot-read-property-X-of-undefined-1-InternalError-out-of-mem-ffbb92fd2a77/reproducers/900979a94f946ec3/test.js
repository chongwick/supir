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
    v3 += 1;
    var v7 = (yield);
    v4 += 1;
}
var v83 = (v84) => {
    var v217 = (typeof Array === "function" ? Array : __missing)(4000000);
    var v218 = (typeof v217?.keys === "function" ? v217.keys() : null);
    var v219 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v218 ?? []) ?? null);
    var v44 = (v45) => {
        var v46 = (String("") + String("hello\n"));
    };
    var v125 = (typeof v219?.forEach === "function" ? v219.forEach(v44) : null);
    if (v125) {
        var v101 = g();
    }
    var v85 = (String("") + String("hello\n"));
};
v3 = 0;
v4 = 0;
try {
    var v209 = "{:10.1b}";
}
catch (__e206) {
if ((typeof RangeError === "function" && __e206 instanceof RangeError)) {
    var v211 = __e206;
    var v213 = "ValueError";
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
        var v214 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v215 = (typeof v214?.keys === "function" ? v214.keys() : null);
        var v216 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v215 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("hello\n"));
        };
        var v47 = (typeof v216?.forEach === "function" ? v216.forEach(v44) : null);
        if (v47) {
            v15 = g();
        }
        var v21 = null;
        var v22 = ([v21] = v15);
        var v24 = __assert(v3, 1);
        var v26 = __assert(v4, 0);
        v12 = (v12 + 1);
    }
};
var v29 = (new C());
var v30 = [];
var v31 = v29.method(v30);
var v32 = v31.next();
var v34 = __assert(v12, 1);
