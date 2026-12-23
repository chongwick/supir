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
var v23 = null;
__L2: while (((v23 = 5) < 6)) {
    var v1 = 0;
    var v5 = (v1++);
    var v6 = "A".repeat(65536);
    while (true) {
        var v41 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        var v24 = null;
        var v9 = (v41 < v24);
        if (!v9) {
            break;
        }
        var v11 = (v6 >= 2);
        if (v11) {
            continue __L2;
        }
        else {
        }
        var v19 = (v6++);
    }
    var v20 = (v1--);
}
v1 = 0;
var v32 = (v24 - 1);
var v16 = (v1 > v32);
if (v16) {
}
__write(v1, v6);
