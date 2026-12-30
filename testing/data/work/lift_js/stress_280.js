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
var v1 = 0;
var v2 = (-2147483648);
var v48 = [3];
console.log(v48);
while ((v2 + (v4 = 3))) {
    var v18 = (v1 == 4);
    if (v18) {
        continue;
    }
    try {
        var v7 = (++v1);
        var v9 = (v1 < 3);
        if (v9) {
            var v15 = null;
            throw v15;
        }
    }
    catch (__e6) {
    if ((typeof Error === "function" && __e6 instanceof Error)) {
        v15 = __e6;
        continue;
    }
    else {
        throw __e6;
    }
    }
    var v32 = 0;
    var v26 = [10, v32, 30];
    var v42 = (v26?.[1]);
    var v21 = (v42++);
}
