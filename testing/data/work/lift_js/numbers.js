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
var v9 = JSON;
var v8 = [0, (-7), 1.5, (-2.5), 1e+300, 1e-07, 2147483648];
var v10 = v9.stringify(v8);
console.log(v10);
var v14 = ((-2) ** 2);
var v16 = (5).toFixed();
console.log(v14, v16, (-1180591620717411303424n), 100000000000000000000000000000000000000000000000000);
