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
var v8 = null;
function f() {
    v8 = 5;
    var v10 = () => {
        return v8;
    };
    var v13 = v8();
    return v13;
}
var v1 = 5;
console.log(v1);
var v17 = 1;
var v22 = "only here";
if (v22) {
    v17 = 3;
    v17 = 4;
    v17 = 2;
    v22 = "only here";
    do {
        v1 -= Infinity;
        v8 = 0;
        var v15 = f();
        console.log(v8);
        v22 = null;
    } while ((v17 >= 0));
}
console.log(v17, v22);
