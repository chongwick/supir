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
var v1 = 0;
var v2 = 0;
var v5 = (NaN < NaN);
console.log(v5);
while (v5) {
    try {
        var v7 = (++v1);
        if (3) {
            continue;
            var v12 = (new Error("again"));
            throw v12;
        }
    }
    catch (__e6) {
    if ((typeof Error === "function" && __e6 instanceof Error)) {
        var v15 = __e6;
        continue;
    }
    else {
        throw __e6;
    }
    }
    if (4) {
        continue;
    }
    var v48 = null;
    var v21 = (++v48);
}
