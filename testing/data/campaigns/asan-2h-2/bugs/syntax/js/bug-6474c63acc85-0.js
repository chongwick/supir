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
    _private_a = 1;
    static async;
    _private_b = 2;
    check() {
        var v5 = this;
        var v6 = v5._private_a;
        var v7 = this;
        var v8 = v7._private_b;
        var v9 = [v6, v8];
        return v9;
    }
};
var v11 = C;
var v12 = (new (v11)());
var v13 = Object;
var v14 = v13.keys(v12);
var v16 = ["async"];
var v17 = __assert(v14, v16);
var v18 = Object;
var v19 = v18.keys(v11);
var v22 = __assert(v19, NaN);
var v23 = v12.check();
var v26 = [1, 2];
var v27 = __assert(v23, v26);
