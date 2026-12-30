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
var v1 = 1;
function area_7({w: v8, h: v10 = null} = {}) {
    var v11 = (v8 * v10);
    return v11;
}
var v15 = area_7({ w: 3, h: 4 });
console.log(v15);
var v16 = null;
var v2 = v16;
var _9lives_17 = class _9lives_17 {
};
v1 %= 4;
v1 = "now a string";
console.log(v1, v2);
var v6 = null;
var v18 = _9lives_17;
var v19 = (new (__constructible(v18))());
var v20 = __clone(v6);
var v21 = (delete v20?.x);
