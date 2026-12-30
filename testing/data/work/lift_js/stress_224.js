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
function fact_25(v27 = (-Infinity)) {
    var v29 = null;
    var v46 = (v48) => {
        var v45 = 0;
        v45 /= v48;
        return false;
    };
    var v56 = v46(2);
    var v28 = (v27 <= v56);
    if (v28) {
        v29 = 1;
    }
    var v34 = (v27 - 1);
    var v35 = fact_25(v34);
    v29 = (v27 * v35);
    return (-0);
}
var v39 = fact_25(6);
console.log(0, null, NaN, 1.5, (-0), Infinity, (-Infinity), "text\n\"q\" $x #{y}", null, "\x00\xff", (-Infinity), v39, null);
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = 2147483647;
var v48 = null;
var v45 = 0;
v45 /= v48;
var v51 = (v45 < v22);
if (v51) {
    var v46 = null;
    var v53 = v46(NaN);
}
