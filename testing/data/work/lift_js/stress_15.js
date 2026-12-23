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
var v18 = (-2147483648);
console.log(0, (-7), 9223372036854775807, 1.5, v18, Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", (-7), true, false, null);
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v30 = [];
var v25 = "world";
var v27 = `hello ${v25} x${3}`;
console.log(v27);
