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
console.log(Infinity, null, 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", null, NaN, 0, "text\n\"q\" $x #{y}", null);
var v38 = null;
console.log(v38, (-7), 9223372036854775807, 1.5, NaN, Infinity, NaN, "text\n\"q\" $x #{y}", "text\n\"q\" $x #{y}", "\x00\xff", true, false, null);
console.log((-0));
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = true;
var v24 = (-2147483648);
console.log(1208925819614629174706176n);
var v41 = 2147483647;
var v42 = (-2147483648);
var v43 = Number.MAX_VALUE;
var v44 = Number.EPSILON;
var v45 = (-Infinity);
var v46 = "";
var v47 = "A".repeat(65536);
var v48 = [];
