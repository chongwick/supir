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
var v11 = (new C());
var v12 = Object;
var v13 = v12.keys(v11);
var v15 = ["async"];
var v16 = __assert(v13, v15);
var v27 = [];
var v34 = (v27[0] = 0.1);
var v18 = v34.keys(C);
var v20 = ["async"];
var v21 = __assert(v18, v20);
var v22 = v11.check();
var v25 = [1, 2];
var v26 = __assert(v22, v25);
