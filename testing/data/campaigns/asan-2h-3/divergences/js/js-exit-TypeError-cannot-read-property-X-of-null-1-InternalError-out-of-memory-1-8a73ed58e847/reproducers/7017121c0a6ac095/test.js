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
    v4 &&= 1;
}
var v83 = (v84) => {
    var v397 = (typeof Array === "function" ? Array : __missing)(4000000);
    var v398 = (typeof v397?.keys === "function" ? v397.keys() : null);
    var v399 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v398 ?? []) ?? null);
    var v44 = (v45) => {
        var v46 = (String("") + String("\x80"));
    };
    var v125 = (typeof v399?.forEach === "function" ? v399.forEach(v44) : null);
    if (v125) {
        var v101 = g();
    }
    var v85 = ("" <= "hello\n");
};
v3 = 0;
v4 = 0;
try {
    var v209 = Infinity;
}
catch (__e206) {
if ((typeof RangeError === "function" && __e206 instanceof RangeError)) {
    var v211 = __e206;
    var v404 = (10000 + 1);
    var v405 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, v404) ?? null);
    var v406 = ({"length": v405});
    var v407 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v406 ?? []) ?? null);
    var v408 = (typeof v407?.keys === "function" ? v407.keys() : null);
    var v409 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v408 ?? []) ?? null);
    var v291 = null;
    var v293 = (v291?.args);
    var v295 = (v293?.[0]);
    var v274 = (typeof v409?.slice === "function" ? v409.slice(v295) : null);
    var v400 = (typeof v274?.values === "function" ? v274.values() : null);
    var v275 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v400 ?? []) ?? null);
    var v213 = v275;
}
else {
    throw __e206;
}
}
var v12 = 0;
var C = class C {
    *method(v14) {
        var v15 = null;
        var v394 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v395 = (typeof v394?.keys === "function" ? v394.keys() : null);
        var v396 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v395 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("\x80"));
        };
        var v47 = (typeof v396?.forEach === "function" ? v396.forEach(v44) : null);
        if (v47) {
            try {
                var v389 = "{:10.1b}";
            }
            catch (__e386) {
            if ((typeof RangeError === "function" && __e386 instanceof RangeError)) {
                var v391 = __e386;
                var v393 = "ValueError";
            }
            else {
                throw __e386;
            }
            }
            v15 = g();
            try {
                var v264 = "{:10.1b}";
            }
            catch (__e261) {
            if ((typeof RangeError === "function" && __e261 instanceof RangeError)) {
                var v266 = __e261;
                var v268 = "ValueError";
            }
            else {
                throw __e261;
            }
            }
        }
        var v21 = null;
        var v22 = ([v21] = v15);
        var v24 = __assert(v3, 1);
        var v26 = __assert(v4, "1");
        v12 = ("ValueError" + "1");
    }
};
var v29 = (new C());
var v30 = [];
var v31 = v29.method(v30);
var v32 = v31.next();
var v34 = __assert(v12, 1);
