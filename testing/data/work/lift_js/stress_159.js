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
function fact_10(v12 = 5) {
    var v15 = Number.MAX_VALUE;
    var v14 = (v12 <= 1);
    if (v14) {
        v15 = 1;
    }
    else {
        var v20 = (v12 - 1);
        var v21 = fact_10(v20);
        v15 = (v12 * v21);
    }
    return v15;
}
while ((v2 < 10)) {
    v1 += v2;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, v7);
