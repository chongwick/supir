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
var v1 = 1;
function f() {
    var v11 = null;
    var v13 = () => {
        return v11;
    };
    v11 = 5;
    var v4 = v1;
    return v4;
}
var v2 = 2;
var v3 = () => {
    var v11 = null;
    var v4 = v1;
    var v13 = () => {
        return v11;
    };
    v4 = (v13 + 5);
    v2 = v4;
    return v4;
    v11 = 0;
    var v18 = f();
    console.log(v11);
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
var v11 = 5;
console.log(v9, v11, v2);
v9 = null;
