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
        var v33 = (yield 1);
    }
    *b() {
        var v36 = (yield 2);
    }
};
var v1 = null;
try {
    var v3 = v1;
    v1 = "MAX_VALUE";
    var v6 = Reflect;
    var v5 = Number;
    var v19 = null;
    var v27 = (String(v19) + String("#1.2: max_value in (max_value = \"MAX_VALUE\", Number) throw ReferenceError. Actual: "));
    var v28 = (new Error(v27));
    var v7 = v6.has(v5, v28);
    var v10 = v1;
    v1 = "MAX_VALUE";
    var v13 = Reflect;
    var v12 = Number;
    var v14 = v13.has(v12, v10);
    var v15 = (String("#1.1: max_value in (max_value = \"MAX_VALUE\", Number) throw ReferenceError. Actual: ") + String(v14));
    var v16 = (new Error(v15));
    throw v16;
}
catch (__e2) {
    v19 = __e2;
    v5 = Number;
    if (v5) {
        v27 = (String(v19) + String("#1.2: max_value in (max_value = \"MAX_VALUE\", Number) throw ReferenceError. Actual: "));
        v28 = (new Error(v27));
        throw v28;
    }
}
