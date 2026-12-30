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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
console.log(0, (-7), 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "A".repeat(65536), "\x00\xff", true, false, null);
__write(1208925819614629174706176n);
var Base_39 = class Base_39 {
    static hello() {
        return "hi";
    }
};
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
v24 = 0;
var v26 = null;
v26 = (v28) => {
    var v66 = (typeof Base_39?.hello === "function" ? Base_39.hello() : null);
    var v25 = (v66 + v28);
    var v31 = (v25 < "A".repeat(65536));
    if (v31) {
        var v33 = v26(v28);
    }
    return v25;
};
var v36 = v26(2);
console.log(v36);
console.log(v24);
