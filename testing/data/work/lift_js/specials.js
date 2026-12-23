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
console.log(2147483647);
console.log((-2147483648));
console.log(Number.MAX_VALUE);
console.log(Number.EPSILON);
console.log(NaN);
console.log(Infinity);
console.log((-Infinity));
console.log((-0));
console.log("");
console.log(null);
console.log(true);
console.log(false);
console.log([]);
var v28 = "A".repeat(65536).length;
console.log(v28);
