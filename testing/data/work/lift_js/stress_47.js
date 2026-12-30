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
    var v3 = (yield 1);
    var v5 = (yield [[], v3]);
    console.log(0);
    var v43 = null;
    var v8 = (yield* v43);
}
var v3 = "again";
var v24 = (new Error(v3));
var v21 = (v24 < 3);
if (v21) {
    var v30 = (0 == 4);
    if (v30) {
        try {
            var v13 = 0;
            var v19 = (++v13);
        }
        catch (__e18) {
            var v45 = __e18;
        }
    }
    throw 0;
}
var v9 = gen_1();
for (var v11 of __values(v9)) {
    console.log(v11);
}
