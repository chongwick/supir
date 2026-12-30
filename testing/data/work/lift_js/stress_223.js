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
var v20 = null;
var v4 = [1, 2, 3];
var v5 = null;
var v13 = 4;
var v8 = v5;
if (v8) {
    v8 = ((-5) < 9223372036854775807);
    v13 = 1;
    var v18 = Number.MAX_VALUE;
    var v15 = (v18 > 0);
    if (v15) {
        v13 = 2;
    }
    else if ((2147483647 < (v20 = (-5)))) {
        v13 = 3;
        var v27 = (-7);
        var v41 = null;
        console.log(0, v27, 9223372036854775807, "\x00\xff", v13, v4, (-Infinity), "text\n\"q\" $x #{y}", 9223372036854775807, v20, true, false, v41);
        console.log(1208925819614629174706176n);
        v41 = null;
        var v42 = 2147483647;
        var v43 = (-2147483648);
        var v44 = Number.MAX_VALUE;
        var v45 = Number.EPSILON;
        var v46 = (-Infinity);
        var v47 = "";
        var v48 = "A".repeat(65536);
        var v49 = [];
    }
    console.log(v13, v18);
}
while (true) {
    v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    v8 = v5;
    if (!v8) {
        break;
    }
    console.log(v5);
    v27 = null;
}
