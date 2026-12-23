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
function attempt(v2) {
    try {
        throw v2;
    }
    catch (__e3) {
    if ((typeof NoSuchClass === "function" && __e3 instanceof NoSuchClass) || (typeof TypeError === "function" && __e3 instanceof TypeError)) {
        var v6 = __e3;
        console.log("NoSuchClass,TypeError", v6);
    }
    else if ((typeof RangeError === "function" && __e3 instanceof RangeError)) {
        v6 = __e3;
        console.log("RangeError", v6);
    }
    else if (true) {
        v6 = __e3;
        console.log("", v6);
    }
    else {
        throw __e3;
    }
    }
    finally {
        console.log("finally");
    }
}
var v21 = attempt(null);
var v22 = (new RangeError());
var v23 = attempt(v22);
