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
var v4 = null;
var v17 = null;
var v13 = null;
var v15 = null;
var v9 = (-Infinity);
for (; ((v17 = ((v15 = 0) < (v13 = 0))) < (v4 = 20)); (v9--)) {
    for (var __again14 = false; ; __again14 = true) {
        if (__again14) {
            __write(v13);
            var v12 = null;
            var v8 = (v12++);
        }
        if (!v17) {
            break;
        }
        v13 += v15;
    }
    var v1 = 0;
    v1 >>>= v9;
    if (v4) {
        continue;
    }
}
if (v8) {
}
v1 = 0;
__write(v13);
v12 = null;
