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
var v11 = null;
var v1 = 5;
console.log(v1);
do {
    var v10 = false;
    v1 = (2 - v10);
    var v8 = 0;
    for (var v3, v13; (v11 = 20); v3 = "", v13 = (--v3)) {
        v8 += "";
        var v15 = (v10 % v11);
        if (v15) {
            continue;
        }
    }
    console.log(v8);
} while (v13);
