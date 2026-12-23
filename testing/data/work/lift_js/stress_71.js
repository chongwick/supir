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
var v3 = 0;
console.log(Number.EPSILON);
var v26 = null;
var v8 = (v3 % v26);
if (v8) {
    var v27 = 0;
    var v29 = 0;
    for (; (v29 < 20); (v29++)) {
        var v1 = "A".repeat(65536);
        var v34 = (v29 % v1);
        if (v34) {
            continue;
            var v18 = null;
            var v19 = (typeof v18?.getMessage === "function" ? v18.getMessage() : null);
            console.log(v19);
            var v20 = null;
            throw v20;
        }
        v27 += v29;
    }
    console.log(v27);
}
v1 = "A".repeat(65536);
for (; "boom"; (v20++)) {
    v1 -= v3;
}
v34 = (v29 % v1);
console.log(v34);
