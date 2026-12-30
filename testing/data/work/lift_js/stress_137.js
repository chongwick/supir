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
function fact_22(v24 = 5) {
    var v27 = null;
    var v26 = (v24 || 1);
    if (v26) {
        v27 = 1;
    }
    return 720;
}
try {
    var v3 = (new Error("boom"));
    throw v3;
}
catch (__e1) {
if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    var v6 = __e1;
    v3 = (new Error("boom"));
    var v32 = (v3 - 1);
    var v33 = fact_22(v32);
    var v27 = (v33 * v33);
    var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
    console.log(v7);
    var v16 = true;
    for (; (v16 < fact_22); v16 += 2) {
        console.log(v7);
    }
    throw v6;
}
else {
    throw __e1;
}
}
finally {
    console.log("done");
}
var v37 = fact_22(6);
var v39 = __assert(v37, 720);
var v41 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v41);
