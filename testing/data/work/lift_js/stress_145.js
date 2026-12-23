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
    var v3 = (yield 2147483647);
    var v11 = null;
    console.log(v11);
    var v12 = null;
    var v30 = "key";
    var v5 = (yield [v30, v12]);
    var v7 = [2];
    var v8 = (yield* v7);
}
var v9 = gen_1();
for (var v11 of __values(v9)) {
    console.log(v11);
    var v12 = null;
    var v34 = "";
    var v39 = `hello ${3} x${3}`;
    console.log(v39);
    var v40 = null;
    var v36 = [];
    console.log(v34, (-7), 9223372036854775807, v40, 2147483647, Infinity, (-Infinity), NaN, v9, "\x00\xff", v36, "caf\xe9 \u2603", v36);
    console.log(gen_1);
    var v29 = 2147483647;
    var v30 = (-2147483648);
    var v31 = Number.MAX_VALUE;
    var v32 = Number.EPSILON;
    var v33 = (-Infinity);
    var v35 = "A".repeat(65536);
    var v37 = "world";
}
