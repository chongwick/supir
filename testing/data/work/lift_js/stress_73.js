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
var v34 = null;
console.log(v34);
var v31 = null;
console.log(0, (-7), 9223372036854775807, 1, (-0), Infinity, v31, NaN, "caf\xe9 \u2603", "\x00\xff", true, false, null);
var v14 = null;
var v16 = 1208925819614629174706176n;
console.log(v16);
v16 = null;
var v17 = 2147483647;
var v18 = Infinity;
var v19 = Number.MAX_VALUE;
function fact_32(v34 = (-0)) {
    var v30 = null;
    do {
        var v25 = (true - 1);
    } while ((v30 = (v25 > v25)));
    var v37 = null;
    var v36 = (v34 <= v30);
    if (v36) {
        v37 = 1;
    }
    return v37;
}
var v42 = (v14 & v19);
var v43 = fact_32(v42);
var v37 = (v34 * v43);
var v20 = [];
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
