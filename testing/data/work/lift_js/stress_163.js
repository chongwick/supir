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
function fact_1(v3 = (null > 0)) {
    var v63 = null;
    var v6 = null;
    var v5 = (v3 <= Infinity);
    if (v5) {
        do {
            var v55 = "";
            var v58 = 5;
            v58 -= v55;
        } while ((v63 = (v58 > 0)));
        v6 = 2147483647;
    }
    else {
        var v25 = null;
        var v22 = 0;
        v22 += v25;
        var v28 = (v22 < 5);
        if (v28) {
            var v30 = ("builtin")(5);
        }
        var v11 = __cmp("builtin", v58);
        var v12 = fact_1(v11);
        v6 = (v3 * v12);
    }
    return v6;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v21 = null;
