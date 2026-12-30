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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
var v17 = null;
var v12 = null;
var v1 = (-0);
console.log(Infinity);
var v9 = 0;
for (; (v12 = 2); v9 -= v12) {
    console.log(v9);
    var v15 = Number.EPSILON;
    var v16 = null;
    v17 = function () {
        var v6 = null;
        var v5 = null;
        do {
            v1 -= 1;
        } while ((v6 = __cmp(v1, (v5 = Infinity))));
        var v18 = v15;
        v18 = (v17 + false);
        v16 = v18;
        return v18;
    };
    var v23 = (typeof v17 === "function" ? v17 : __missing)();
    var v6 = __cmp(v1, Infinity);
    console.log(v23, v6, v16);
}
