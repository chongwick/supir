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
var v2 = 0;
var C = class C {
    static *method(v4, v6 = 39) {
        var v8 = __assert(v4, 42);
        var v10 = __assert(v6, 39);
        v2 = (v2 + 1);
    }
};
var v16 = C.method(42, null, 1);
var v17 = v16.next();
var v18 = C.method;
var v20 = __assert(v2, 1);
var v23 = __assert(0, 1);
var C_24 = class C_24 {
    async;
    a = 1;
    static async;
    b = 2;
};
