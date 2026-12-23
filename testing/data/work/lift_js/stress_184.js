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
var v8 = null;
var v1 = 1;
var v3 = (v1 > 0);
if (v3) {
    v1 = "A".repeat(65536);
    var v6 = "only here";
}
else if ((v1 < (v8 = (-5)))) {
    v1 = 3;
}
else {
    v1 = 4;
    var v14 = "A".repeat(65536);
    var v15 = Infinity;
    v15 = (v17) => {
        v14 += v8;
        var v20 = (2 < 5);
        if (v20) {
            var v22 = v15(v17);
        }
        return v14;
    };
    var v25 = v15(2);
    console.log(v25);
    __write(v14);
}
__write(v1, v6);
v15 = null;
