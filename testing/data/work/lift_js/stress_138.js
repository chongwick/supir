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
var v1 = 2147483647;
function f() {
    if (v8) {
    }
    v1 = 5;
    var v12 = 0;
    return v12;
    var v10 = 0;
    for (var __again11 = false; ; __again11 = true) {
        if (__again11) {
            console.log(v10);
            var v15 = null;
            v15 = (v15++);
        }
        if (!v10) {
            break;
        }
        v10 = (v1 + v12);
    }
    console.log(v10);
    v15 = null;
}
v8 = f();
var v3 = () => {
    return v1;
};
var v12 = 0;
var v10 = (v1 + v12);
console.log(v10);
var v15 = null;
v15 = (v15++);
console.log(v15);
