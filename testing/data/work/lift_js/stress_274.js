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
var v1 = 1;
var v2 = v1;
var v9 = v1;
var v11 = v9;
v1 = (v11 >>> v1);
v1 = 2147483647;
for (var v17 of __values(1)) {
    var v13 = [2];
    console.log(v13);
    var v18 = null;
    function* gen_7() {
        var v1 = 1;
        var v9 = (yield v1);
        var v13 = [2];
        console.log(v13);
        var v18 = null;
        var v11 = (yield [v18, v9]);
        var v14 = (yield* v9);
    }
}
console.log(v11, 2);
