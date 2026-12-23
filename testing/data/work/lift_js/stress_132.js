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
var v3 = null;
var v20 = Number.EPSILON;
console.log(v20, (-7), (-0), 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", false, NaN, "A".repeat(65536));
console.log(Number.MAX_VALUE);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
var v25 = 0;
var v26 = 0;
while (((v3 = (-0)) < 3)) {
    try {
        var v31 = (v25--);
        var v33 = (v25 < 3);
        if (v33) {
            var v1 = "again";
            var v36 = (new StandardError(v1));
            throw v36;
        }
    }
    catch (__e30) {
    if ((typeof Error === "function" && __e30 instanceof Error)) {
        var v39 = __e30;
        continue;
    }
    else {
        throw __e30;
    }
    }
    var v42 = (v25 == 4);
    if (v42) {
        continue;
    }
    var v45 = (v26++);
}
console.log(v25);
