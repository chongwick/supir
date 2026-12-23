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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
async function static__1({w: v2, h: v4 = 2} = {}) {
    return "A".repeat(65536);
}
console.log(2);
var Point_11 = class Point_11 {
};
var v16 = 0;
var v33 = __cmp(v16, 4);
if (v33) {
}
var v12 = Number.MAX_VALUE;
try {
    var v20 = ("again" < "A".repeat(65536));
    var v22 = (++v20);
    if ("again") {
        var v27 = (new Error("again"));
        throw v27;
    }
}
catch (__e21) {
    var v39 = __e21;
}
var v13 = (new (__constructible(v22))());
var v14 = __clone(v13);
var v15 = (delete v14.x);
