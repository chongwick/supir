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
var v39 = 5;
console.log(0, [], 5, 1.5, (-0), v39, NaN, "text\n\"q\" $x #{y}", "text\n\"q\" $x #{y}", "\x00\xff", true, false, null);
console.log(Infinity);
var v17 = 2147483647;
var v28 = null;
var v25 = 0;
v25 += v28;
var v31 = (v25 < 5);
if (v31) {
    var v26 = (v28) => {
        var v4 = null;
        v25 += v28;
        return v25;
        do {
            v39 -= false;
        } while ((v39 > (v4 = 1.5)));
    };
    var v33 = v26(v28);
}
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
