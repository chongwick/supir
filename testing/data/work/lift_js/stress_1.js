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
var v21 = null;
var v1 = Number.MAX_VALUE;
var v2 = v1;
var v22 = null;
var v12 = null;
v1 = (v12 + v22);
v1 = "now a string";
console.log(v1, v12);
try {
    throw NaN;
}
finally {
    throw v12;
    v22 = (v24) => {
        v21 ??= v24;
        var v27 = (v21 * v1);
        if (v27) {
            var v29 = v22(v24);
        }
        return v21;
    };
    var v13 = (typeof v22?.getMessage === "function" ? v22.getMessage() : null);
    console.log(v13);
    var v14 = null;
    __write("done");
}
v21 = 0;
v22 = null;
console.log(v14);
__write(v21);
