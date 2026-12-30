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
function* gen_22() {
    var v5 = 1;
    var v24 = (yield v5);
    var v26 = (yield ["key", v24]);
    var v28 = [Infinity];
    var v29 = (yield* v28);
}
function fact_1(v3 = null) {
    var v6 = null;
    var v11 = (v3 - fact_1);
    var v12 = fact_1(v11);
    v6 = (1 || v12);
    var v30 = gen_22();
    for (var v32 of __values(v30)) {
        var v5 = 1;
        var v24 = v5;
        if (v24) {
            v6 = 1;
        }
        console.log(1);
    }
    return 720;
}
var v34 = 5;
var v16 = fact_1(v34);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)(5);
console.log(v20);
