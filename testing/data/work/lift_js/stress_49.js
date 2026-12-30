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
var v27 = null;
var v1 = null;
function f() {
    var v29 = () => {
        v1 = 3;
        return 0;
        var v14 = 4;
        v14 = 3;
    };
    v27 = (-2147483648);
    return v27;
}
v1 = 1;
var v3 = (v1 ^ 0);
if (v3) {
    v1 = [];
    var v6 = "only here";
}
else {
    v1 = 4;
}
console.log(v1, v27);
v27 = 0;
var v34 = f();
console.log(v34);
