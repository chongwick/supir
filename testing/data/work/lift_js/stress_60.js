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
var v42 = null;
var v2 = null;
var v1 = 0;
while (((v42 = (v2 = 0).test("a/bb/")) < 3)) {
    try {
        var v7 = (v1--);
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
    var v18 = (v1 / 4);
    if (v18) {
        continue;
    }
    if (v2) {
        function hot(v24, v25) {
            var v35 = hot(v42, 1.5);
            console.log(v35);
            var v36 = null;
            return v36;
        }
        throw v42;
    }
    var v21 = (v2++);
}
console.log(v1);
