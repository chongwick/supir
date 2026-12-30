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
function fact_15(v17 = null) {
    var v2 = (v4) => {
        var v26 = null;
        var v1 = 0;
        v1 += v26;
        return v1;
    };
    var v1 = 0;
    __write(v1);
    var v14 = null;
    var v20 = (v17 * v14);
    v20 = null;
    return v20;
}
var v26 = fact_15(NaN);
var v1 = 0;
v1 += v26;
var v7 = (v1 < 5);
if (v7) {
    var v20 = 1;
    if (v7) {
        var v2 = null;
        var v54 = Number.MAX_VALUE;
        var v9 = v2(v54);
        var v30 = fact_15(6);
        var v32 = __assert(v30, 720);
        var v34 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v34);
    }
}
v1 = 0;
v2 = null;
var v55 = Number.EPSILON;
console.log(v55);
var v13 = null;
__write(v1);
var v14 = null;
