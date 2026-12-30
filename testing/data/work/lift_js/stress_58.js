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
var v27 = 0;
var v25 = 0;
v25 += v27;
console.log(v25);
var v36 = null;
var v20 = Number.EPSILON;
console.log(v36, (-7), 9223372036854775807, 1.5, (-0), Infinity, v20, 2, "caf\xe9 \u2603", "\x00\xff", true, false, null);
var v14 = null;
console.log(v14);
var v16 = null;
var v17 = 2147483647;
var v18 = (-2147483648);
for (; (v27 < ""); (v27++)) {
    v25 += v27;
}
var v19 = Number.MAX_VALUE;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
v25 = 0;
if (v16) {
}
