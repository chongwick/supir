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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var v3 = null;
var v4 = null;
function* g() {
    v3 += 1;
    var v7 = (yield);
    v4 += 1;
}
var v83 = (v84) => {
    if (0.0) {
        var v101 = g();
    }
    var v85 = ("" <= "hello\n");
};
v3 = 0;
v4 = 0;
try {
    var v394 = () => {
        return true;
    };
    var v397 = v394;
    var v403 = v397;
    var v405 = __assert(v403, false);
    var v209 = v405;
}
catch (__e206) {
if ((typeof RangeError === "function" && __e206 instanceof RangeError)) {
    var v211 = __e206;
    var v714 = (10000 + 1);
    var v715 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, v714) ?? null);
    var v716 = ({"length": v715});
    var v717 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v716 ?? []) ?? null);
    var v718 = (typeof v717?.keys === "function" ? v717.keys() : null);
    var v719 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v718 ?? []) ?? null);
    var v291 = null;
    var v293 = (v291?.args);
    var v295 = (v293?.[0]);
    var v274 = (typeof v719?.slice === "function" ? v719.slice(v295) : null);
    var v710 = (typeof v274?.values === "function" ? v274.values() : null);
    var v275 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v710 ?? []) ?? null);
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
        var v707 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v708 = (typeof v707?.keys === "function" ? v707.keys() : null);
        var v709 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v708 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("hello\n"));
            var v499 = true;
            var v546 = 400;
            for (var v548 of __values(v546)) {
                var v551 = (-1);
                var v554 = v551;
                var v555 = ((v499 ??= [])[v554] = "ab");
            }
        };
        var v47 = (typeof v709?.forEach === "function" ? v709.forEach(v44) : null);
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
                try {
                    var v658 = [1];
                    var v660 = v658;
                    var v662 = v660;
                    var v664 = "failed to raise KeyError";
                }
                catch (__e659) {
                if ((typeof ReferenceError === "function" && __e659 instanceof ReferenceError)) {
                    var v666 = __e659;
                    var v671 = 8.0;
                }
                else {
                    throw __e659;
                }
                }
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
