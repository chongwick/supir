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
var v5 = [1, 2, 3, 4];
var v6 = null;
var v7 = null;
var v8 = null;
function fact_12(v14 = Infinity) {
    var v17 = null;
    var v16 = (v14 <= 6);
    if (v16) {
        v17 = 1;
    }
    else {
        var v22 = (v14 - 1);
        var v23 = fact_12(v22);
        v17 = (v14 * v23);
    }
    return v17;
}
var v27 = fact_12(6);
var v29 = __assert(v27, 720);
var v9 = ([v6, v29, ...v8] = v5);
v8 = ([v7, v6] = v5);
console.log(2, v7, v8);
var v31 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v31);
