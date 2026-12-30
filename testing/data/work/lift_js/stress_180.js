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
var v4 = null;
var v3 = null;
console.log("done");
var v13 = null;
throw v13;
var v2 = NaN;
for (; (v4 = (v2 ^ (v3 = 6))); v4 = (v2 + v13)) {
    console.log(v4);
    var v7 = null;
    try {
        throw v7;
    }
    catch (__e8) {
    if ((typeof Error === "function" && __e8 instanceof Error)) {
        v13 = __e8;
        var v10 = (new Error("done"));
        console.log(v10);
    }
    else {
        throw __e8;
    }
    }
}
