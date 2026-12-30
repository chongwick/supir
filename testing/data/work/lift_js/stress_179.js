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
function __missing() {
    return null;
}
var v1 = "world";
function fact_5(v7 = 5) {
    var v10 = null;
    return v10;
    if (v10) {
        v10 = 1;
    }
    else {
        var v15 = (6 - 1);
        var v16 = fact_5(v15);
        v10 = (v7 * v16);
    }
}
var v3 = `hello ${v1} x${Infinity}`;
console.log(v3);
var v10 = 1;
var v24 = (typeof strlen === "function" ? strlen : __missing)(v10);
var v20 = fact_5(v24);
var v22 = __assert(v20, 720);
console.log(v24);
