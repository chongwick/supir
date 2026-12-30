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
var v5 = (String(1024) + String(1024));
var v6 = (typeof ",{}"?.repeat === "function" ? ",{}".repeat(v5) : null);
var v7 = (String("{}") + String(v6));
var v9 = (String("[") + String(v7));
var v11 = (String(v9) + String("]"));
var v14 = 0;
try {
    var v63 = (typeof String === "function" ? String : __missing)("hello");
    try {
        var v90 = (typeof String === "function" ? String : __missing)("hello");
        try {
            var v95 = (typeof String === "function" ? String : __missing)("hello");
        }
        catch (__e93) {
            var v97 = __e93;
        }
    }
    catch (__e85) {
        var v92 = __e85;
    }
}
catch (__e60) {
    var v65 = __e60;
}
var C = class C {
    method() {
        var v17 = arguments;
        var v18 = v17.length;
        var v20 = __assert(v18, 1);
        var v21 = arguments;
        var v23 = v21[0];
        var v25 = __assert(v23, 42);
        v14 = (1 + v14);
        var C_42 = class C_42 {
            method() {
                var v44 = arguments;
                var v45 = v44.length;
                var v47 = __assert(v45, 1);
                var v48 = arguments;
                var v50 = v48[0];
                var v52 = __assert(v50, 42);
                v14 = (1 + v14);
            }
        };
    }
};
var v12 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v11) ?? null);
var v13 = ((typeof console === "undefined" ? undefined : console)?.log?.(v12) ?? null);
