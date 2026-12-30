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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
var v5 = null;
var v13 = null;
var v14 = (v16) => {
    v13 /= v16;
    return v13;
};
var v1 = 0;
console.log(v1);
var v3 = true;
for (; (v5 = __cmp(v3, Infinity)); (v21++)) {
    var v2 = (v14 % null);
    if (v2) {
        continue;
        v13 = 0;
        v14 = null;
        var v24 = v14(v1);
        console.log(v24);
        console.log(v5);
    }
    var v19 = ("A".repeat(65536) < 5);
    if (v19) {
        var v21 = v14(v1);
    }
    v1 += v3;
}
