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
try {
    var v3 = (new Error("boom"));
    throw v3;
}
catch (__e1) {
if ((typeof Error === "function" && __e1 instanceof Error)) {
    var v6 = __e1;
    var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
    console.log(v7);
}
else if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    v6 = __e1;
    throw v6;
}
else {
    throw __e1;
}
}
finally {
    console.log("done");
}
