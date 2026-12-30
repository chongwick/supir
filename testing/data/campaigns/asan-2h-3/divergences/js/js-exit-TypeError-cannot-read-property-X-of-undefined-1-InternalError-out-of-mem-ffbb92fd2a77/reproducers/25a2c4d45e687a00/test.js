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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var v3 = null;
var v4 = null;
function* g() {
    var v264 = `\n--${v4}--\n`;
    __write(v264);
    var v274 = (new Date());
    var v266 = (typeof v274?.toISOString === "function" ? v274.toISOString() : null);
    var v267 = ((typeof console === "undefined" ? undefined : console)?.log?.(v266) ?? null);
}
var v83 = (v84) => {
    var v271 = (typeof Array === "function" ? Array : __missing)(8000000);
    var v272 = (typeof v271?.keys === "function" ? v271.keys() : null);
    var v273 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v272 ?? []) ?? null);
    var v44 = (v45) => {
        var v46 = (String("") + String("hello\n"));
    };
    var v125 = (typeof v273?.forEach === "function" ? v273.forEach(v44) : null);
    if (v125) {
        var v101 = g();
    }
    var v85 = (String("") + String(0.0));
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
        var v268 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v269 = (typeof v268?.keys === "function" ? v268.keys() : null);
        var v270 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v269 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("hello\n"));
        };
        var v47 = (typeof v270?.forEach === "function" ? v270.forEach(v44) : null);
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
