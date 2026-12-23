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
var v1 = 1;
var v2 = 1;
try {
    var x = v1;
var y = v2;
try {
    x = 5; throw y;
} finally {
    v1 = x;
}
}
catch (__e3) {
    console.log(v1, v2);
}
try {
    var x = v1;
var y = v2;
try {
    var v8 = ((y++, x += 1, nope()));
} finally {
    v1 = x;
    v2 = y;
}
}
catch (__e7) {
    console.log(v1, v2);
}
