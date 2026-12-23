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
function __missing() {
    return null;
}
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    v4 += 5;
    v2 = v4;
    return v4;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
var v11 = 12;
var v87 = Number(v11);
console.log(v87);
var v88 = null;
console.log(v88);
var v28 = null;
console.log(v28);
var v112 = null;
console.log(v9, v1, v112);
console.log((-Infinity), (-7), 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
var v113 = 2147483647;
var v114 = (-2147483648);
var v115 = Number.MAX_VALUE;
var v116 = Number.EPSILON;
var v117 = (-Infinity);
var v118 = "";
var v119 = "A".repeat(65536);
var v120 = [];
