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
var v1 = "world";
var v3 = `hello ${v1} x${v1}`;
__write(v3);
var v4 = null;
var v17 = NaN;
__write(v17);
var v19 = false;
for (; (v21 = (v19 < 20)); (v19--)) {
    v17 = (v1 + v19);
    var v24 = (v19 % 2);
    if (v24) {
        var v7 = "";
        for (; (v7 < 20); (v17++)) {
            var v5 = 0;
            v5 += v7;
            if (v21) {
                continue;
            }
        }
        continue;
    }
}
