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
var v1 = 1;
var x = v1;
try {
    var v2 = (x += 4, x * 2);
} finally {
    v1 = x;
}
console.log(v2, v1);
var x = v1;
try {
    var y = x + 1; x = y
;
} finally {
    v1 = x;
}
var v5 = (typeof y === "undefined" ? undefined : y);
var v6 = (typeof nowhere === "undefined" ? undefined : nowhere);
console.log(v1, v5, v6);
