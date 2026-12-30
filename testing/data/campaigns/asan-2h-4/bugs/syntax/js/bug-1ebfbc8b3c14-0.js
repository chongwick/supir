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
var C = class C {
    async;
    a = 1;
    static async;
    b = 2.0;
};
var v4 = (new C());
var v5 = Object;
var v6 = v5.keys(v4);
var v10 = ["async", "a", "b"];
var v11 = __assert(v6, v10);
var v12 = Object;
var v13 = v12.keys(C);
var v15 = ["async"];
var v16 = __assert(v13, v15);
var v17 = v4.a;
var v18 = v4.b;
var v19 = [v17, v18];
function inner() {
    var v28 = null;
    var v27 = inner.hasOwnProperty("caller");
    if (v27) {
        v28 = inner.caller;
    }
    else {
        v28 = null;
    }
    return v28;
}
var v23 = __assert(v19, inner);
