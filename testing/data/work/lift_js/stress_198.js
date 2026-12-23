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
var v1 = (-0);
var v6 = 0;
console.log(v1, v6);
__L2: while ((v1 < 6)) {
    var v5 = (v1++);
    while ((v6 < 4)) {
        if (v5) {
            continue __L2;
        }
        else {
            var v16 = (v1 === 3);
            if (v16) {
                break __L2;
            }
        }
        var v19 = (v6++);
        try {
            var v24 = (new Error("boom"));
            throw v24;
        }
        catch (__e22) {
        if ((typeof Error === "function" && __e22 instanceof Error)) {
            var v27 = __e22;
            var v28 = (typeof v27?.class === "function" ? v27.class() : null);
            console.log(v28);
        }
        else if ((typeof TypeError === "function" && __e22 instanceof TypeError) || (typeof RangeError === "function" && __e22 instanceof RangeError)) {
            v27 = __e22;
            throw v27;
        }
        else {
            throw __e22;
        }
        }
        finally {
            console.log("done");
        }
    }
    var v20 = (v1++);
}
