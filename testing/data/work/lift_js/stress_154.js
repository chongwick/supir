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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
var v1 = 0;
var Point_20 = class Point_20 {
};
function area_10({w: v11, h: v13 = 2} = {}) {
    while (true) {
        var v1 = 0;
        v1 += v11;
        var v7 = v1;
        console.log(v1, v7);
        var v9 = null;
        var v5 = (v9 < 10);
        if (!v5) {
            break;
        }
        v1 += v11;
        var v2 = 0;
        var v8 = (v2++);
        console.log(4);
        var v19 = null;
        var v21 = Point_20;
        var v22 = (new (__constructible(v21))());
        var v23 = __clone(v22);
        var v24 = (delete v23?.x);
    }
    return 3;
}
var v2 = 0;
var v7 = v1;
console.log(v1, v7);
var v9 = null;
