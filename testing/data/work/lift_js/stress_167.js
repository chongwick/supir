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
console.log("done");
var v1 = "b";
var v31 = null;
var v32 = (typeof v31?.getMessage === "function" ? v31.getMessage() : null);
console.log(v32);
switch (v1) {
    case "a":
        console.log([]);
    case "b":
        try {
            throw v31;
            var v28 = (new Error("boom"));
            throw v28;
        }
        catch (__e26) {
            var v41 = __e26;
        }
        console.log("b");
        break;
    default:
        console.log("none");
        v28 = null;
}
