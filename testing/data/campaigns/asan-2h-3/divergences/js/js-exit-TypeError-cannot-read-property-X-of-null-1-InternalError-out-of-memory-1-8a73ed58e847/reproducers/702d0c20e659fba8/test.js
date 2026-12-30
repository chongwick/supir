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
    var v416 = (typeof Array === "function" ? Array : __missing)(4000000);
    var v417 = (typeof v416?.keys === "function" ? v416.keys() : null);
    var v418 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v417 ?? []) ?? null);
    var v44 = (v45) => {
        var v46 = (String("") + String("hello\n"));
    };
    var v125 = (typeof v418?.forEach === "function" ? v418.forEach(v44) : null);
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
    var v423 = (10000 + 1);
    var v424 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, v423) ?? null);
    var v425 = ({"length": v424});
    var v426 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v425 ?? []) ?? null);
    var v427 = (typeof v426?.keys === "function" ? v426.keys() : null);
    var v428 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v427 ?? []) ?? null);
    var v291 = null;
    var v293 = (v291?.args);
    var v295 = (v293?.[0]);
    var v274 = (typeof v428?.slice === "function" ? v428.slice(v295) : null);
    var v419 = (typeof v274?.values === "function" ? v274.values() : null);
    var v275 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v419 ?? []) ?? null);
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
        var v413 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v414 = (typeof v413?.keys === "function" ? v413.keys() : null);
        var v415 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v414 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("hello\n"));
        };
        var v47 = (typeof v415?.forEach === "function" ? v415.forEach(v44) : null);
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
        v12 = (v12 + "1");
    }
};
var v29 = (new C());
var v30 = [];
var v31 = v29.method(v30);
var v32 = v31.next();
var v34 = __assert(v12, 1);
