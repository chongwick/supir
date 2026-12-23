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
var v10 = null;
var v1 = null;
function f() {
    var v3 = null;
    v3 = () => {
        var v12 = (v1 > v3);
        if (v12) {
            v10 = 2;
            var v15 = "only here";
        }
        else {
            v10 = 4;
        }
        return v1;
    };
    v1 = Number.EPSILON;
    var v6 = v3();
    return v6;
}
v10 = 3;
v1 = Number.MAX_VALUE;
var v8 = f();
console.log(v1);
v10 = 1;
var v15 = "only here";
console.log(f, v15);
