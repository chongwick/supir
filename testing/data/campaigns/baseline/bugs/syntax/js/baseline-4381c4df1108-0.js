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
var v8 = (new C());
var v9 = Object;
var v10 = v9.keys(v8);
var v12 = ["async"];
var v13 = __assert(v10, v12);
var v14 = Object;
var v15 = v14.keys(C);
var v17 = ["async"];
var v18 = __assert(v15, v17);
var v19 = Object;
var v20 = C.prototype;
var v21 = v19.getOwnPropertyNames(v20);
var v25 = ["constructor", "a", "b"];
var v26 = __assert(v21, v25);
var v27 = v8.a();
var v28 = v27.next();
var v29 = v28.value;
var v30 = v8.b();
var v31 = v30.next();
var v32 = v31.value;
var v33 = [v29, v32];
var v36 = [1, 2];
var v37 = __assert(v33, v36);
