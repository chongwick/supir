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
var v6 = null;
var v1 = null;
function f() {
    v1 = 5;
    return v6;
}
v1 = 0;
var v10 = 1;
if (v10) {
    v10 = "";
    var v15 = "A".repeat(65536);
    v10 = 3;
}
else {
    var v3 = () => {
        return v1;
    };
    v10 = 4;
}
var v8 = f();
console.log(v1);
v10 = 1;
console.log(v10, v8);
var v22 = null;
