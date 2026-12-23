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
for (var __again2 = false; ; __again2 = true) {
    if (__again2) {
        __write(1);
        var v23 = null;
        if (!v23) {
            break;
        }
    }
    var v1 = false;
    v1 -= Number.EPSILON;
    var v8 = 0;
    var v9 = 0;
    var v14 = v1;
    console.log(v8, v14);
}
while ((v9 && 10)) {
    v8 += v9;
    do {
        var v17 = (-Infinity);
        v17 *= 1;
    } while (v14);
    v14 = v1;
    var v15 = (++v9);
}
v1 = false;
console.log(1);
