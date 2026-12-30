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
function fact_1(v3 = 5) {
    var v6 = null;
    var v5 = (v3 <= 1);
    if (v5) {
        var v18 = 1;
    }
    else {
        var v12 = fact_1(4);
        v6 = (v3 * v12);
        var v20 = 1;
        var v23 = v20;
        var v22 = (v20 + 4);
        v22 = (-2147483648);
        console.log(v22, v23);
    }
    return v6;
}
var v16 = fact_1(null);
var v20 = 1;
var v23 = v20;
v20 = (typeof strlen === "function" ? strlen : __missing)(v23);
console.log(v20);
var v21 = null;
var v18 = __assert(720, v21);
