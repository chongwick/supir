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
var v5 = [1, 1, 3, 4];
var v6 = null;
var v7 = null;
var v8 = Infinity;
do {
    var v12 = 5;
    console.log(v12, NaN, v8);
    var v11 = null;
    var v17 = (v11 > v7);
    var v9 = ([v8, v7, ...v17] = v5);
    v12 = (v9 - 4);
} while (v17);
v17 = (v11 > v7);
v9 = ([v8, v7, ...v17] = v5);
var v10 = ([v7, v6] = v5);
console.log(v12, NaN, v8);
v11 = null;
