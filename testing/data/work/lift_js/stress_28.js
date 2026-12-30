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
var v1 = "b";
switch (v1) {
    default:
        __write(0);
}
console.log("a");
var v28 = (typeof "a"?.shift === "function" ? "a".shift() : null);
var v31 = v28;
if (v31) {
    v31 = (v28 >>> Number.EPSILON);
    var v27 = [1, Number.EPSILON, 3];
    console.log(v27);
}
v27 = [1, Number.EPSILON, 3];
v28 = null;
while (true) {
    v28 = (typeof "a"?.shift === "function" ? "a".shift() : null);
    v31 = v28;
    if (!"b") {
        break;
    }
    console.log(v28);
}
