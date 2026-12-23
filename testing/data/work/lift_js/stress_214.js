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
var v5 = ["A".repeat(65536), 2, 3, 4];
var v6 = null;
var v10 = null;
var v8 = null;
var v9 = ([v6, v10, ...v8] = v5);
v10 = ([v10, v6] = v5);
console.log(v6, v5, v8);
var v31 = Number.EPSILON;
var v28 = 2147483647;
console.log(0, (-7), 9223372036854775807, 1.5, (-0), Infinity, v6, v31, "caf\xe9 \u2603", v28, true, false, null);
console.log(1208925819614629174706176n);
var v29 = (-2147483648);
var v30 = Number.MAX_VALUE;
var v32 = (-Infinity);
var v33 = "";
var v34 = "A".repeat(65536);
var v35 = [];
