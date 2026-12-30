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
console.log("a");
var v30 = null;
console.log(0, (-7), Number.MAX_VALUE, 1.5, (-0), 1.5, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "b", v30, false, "a");
console.log("caf\xe9 \u2603");
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
console.log("b");
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
var v25 = "b";
switch (v25) {
    case "a":
        console.log(null);
}
