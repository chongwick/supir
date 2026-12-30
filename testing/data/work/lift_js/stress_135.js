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
function __missing() {
    return null;
}
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
function* gen_1() {
    var v3 = (yield "key");
    var v5 = (yield ["key", v3]);
    var v7 = [2];
    var v8 = (yield* v7);
}
var v9 = gen_1();
for (var v11 of __values(v9)) {
    console.log(v11);
}
function fact_13(v15 = 5) {
    var v18 = null;
    var v17 = (v15 <= 1);
    if (v17) {
        v18 = (-Infinity);
    }
    else {
        var v28 = fact_13(6);
        var v23 = (v15 - v28);
        var v24 = fact_13(v23);
        v18 = (v15 * v24);
    }
    return v18;
}
var v28 = fact_13(6);
var v30 = __assert(v28, 720);
var v32 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v32);
