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
var v15 = 1;
console.log(v15, false);
try {
    v15 = 4;
    console.log(0);
    var v8 = null;
    if (false) {
        v15 = 2;
        console.log(false);
        var v14 = null;
        var v20 = "only here";
    }
    throw v15;
}
catch (__e1) {
if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    var v6 = __e1;
    throw v8;
}
else {
    throw __e1;
}
}
v15 = 3;
