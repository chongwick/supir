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
var v36 = null;
var v24 = null;
console.log("a");
var v1 = "b";
switch (v1) {
    case (v24 = "none"):
        console.log("a");
        break;
        var v45 = [];
        var v44 = "A".repeat(65536);
        console.log(v45, (-7), v24, 1.5, (-0), Infinity, NaN, 1208925819614629174706176n, "caf\xe9 \u2603", "\x00\xff", "", v44, null);
        console.log(1208925819614629174706176n);
        var v38 = 2147483647;
        var v39 = (-2147483648);
        var v40 = Number.MAX_VALUE;
        var v41 = Number.MAX_VALUE;
        var v42 = (-Infinity);
        var v16 = 0;
        for (; (v16 < (v36 = 1208925819614629174706176n)); v16 = ("b" + 0)) {
            console.log(v16);
        }
        var v43 = "";
    default:
        console.log(v24);
}
