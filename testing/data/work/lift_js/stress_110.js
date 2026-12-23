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
var v5 = null;
var v1 = [];
var v2 = (-0);
var v7 = v1;
console.log(v1, v7);
var v9 = null;
v9 = 0;
while ((v5 = (v2 < 10))) {
    v1 += v2;
    while (v5) {
        var v11 = true;
        var v10 = (v9 | v11);
        var v8 = (v2++);
        var v16 = v8;
        var v17 = (--v11);
    }
    v8 = (v2++);
}
v11 = true;
console.log(v10, v16);
