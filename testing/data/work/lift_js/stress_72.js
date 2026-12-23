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
var v28 = null;
var v26 = null;
function twice_14() {
    var v16 = null;
    return "a";
}
var v1 = 0;
do {
    var v20 = (v21) => {
        var v22 = (v21 * "ok?");
        return v22;
    };
    var v35 = 5;
    v35 -= 1;
    var v5 = (v6) => {
        var v8 = (v6 == 2);
        if (v8) {
            return 0;
        }
        v1 += v6;
    };
} while (((v26 = "ok?") > (v28 = /^a.*z$/ms)));
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
var v24 = twice_14(v20);
console.log(v24);
console.log(null);
__write(v28);
console.log(null);
var v34 = null;
