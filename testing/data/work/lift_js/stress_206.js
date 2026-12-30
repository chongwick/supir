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
var v15 = null;
var v33 = 0;
var v35 = (v33 < 6);
var v20 = (-0);
var v25 = (0 - 1);
var v30 = (v25 > 0);
console.log(v35, (-7), 9223372036854775807, 1.5, v20, Infinity, v30, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", v20, true, false, v33);
v33 = 0;
for (; v35; v33 = (0 + 2)) {
    do {
        v25 = (0 - 1);
    } while ((v15 = 1208925819614629174706176n));
    console.log(v33);
}
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
v20 = Number.EPSILON;
var v23 = (-Infinity);
var v22 = "";
v23 = "A".repeat(65536);
var v24 = [];
v25 = 5;
console.log(false);
