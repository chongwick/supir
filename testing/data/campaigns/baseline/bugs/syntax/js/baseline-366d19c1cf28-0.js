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
    static async;
    *a() {
        var v4 = (yield 1);
    }
    *b() {
        var v7 = (yield 2);
    }
};
var v8 = C;
var v9 = (new (v8)());
var v10 = Object;
var v11 = v10.keys(v9);
var v13 = ["async"];
var v14 = __assert(v11, v13);
var v15 = Object;
var v16 = v15.keys(v8);
var v18 = ["async"];
var v19 = __assert(v16, v18);
var v20 = Object;
var v21 = v8.prototype;
var v22 = v20.getOwnPropertyNames(v21);
var v26 = ["constructor", "a", "b"];
var v27 = __assert(v22, v26);
var v28 = v9.a();
var v29 = v28.next();
var v30 = v29.value;
var v31 = v9.b();
var v32 = v31.next();
var v33 = v32.value;
var v34 = [v30, v33];
var v37 = [1, 2];
var v38 = __assert(v34, v37);
