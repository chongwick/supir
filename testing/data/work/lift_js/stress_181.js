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
var v5 = [1, 2, 0, (-2147483648)];
var v6 = null;
var v7 = null;
var v8 = null;
var v32 = "b";
var v9 = ([v32, v7, ...v8] = v5);
var v17 = null;
throw v17;
var v10 = ([v7, v6] = v5);
console.log("done");
try {
    var v14 = (new Error("boom"));
    throw v14;
}
catch (__e12) {
    var v57 = __e12;
}
console.log(v6, v7, v8);
