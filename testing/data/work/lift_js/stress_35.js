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
var v1 = 0;
var v5 = (v6) => {
    v1 += v6;
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
function twice_14() {
    var v35 = 0;
    if (v35) {
    }
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    var v24 = null;
    var v36 = null;
    while (((v36 = 0) < (v24 = "A".repeat(65536)))) {
        var v35 = 0;
        v35 += v36;
        var v41 = v35;
        v5 = (v6) => {
            v1 += v6;
        };
        var v42 = (v36--);
    }
    var v28 = /^a.*z$/ms;
    var v8 = (v42 == v28);
    var v22 = (v8 * v1);
    return v22;
    v35 = 0;
    console.log(v35, v41);
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
__write(v1);
var v34 = null;
