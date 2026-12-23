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
var v9 = null;
var v5 = null;
while ((v9 = ((v5 = 0) < 3))) {
    var v22 = (v5 == v9);
    if (v22) {
        continue;
    }
    continue;
    if (v5) {
        console.log("");
        var v4 = null;
        var v16 = (new Error(v4));
        throw v16;
    }
    var v6 = 0;
    var v25 = (v6++);
}
try {
    var v11 = (--v5);
}
catch (__e10) {
    var v28 = __e10;
}
var v1 = "world";
console.log("");
v4 = null;
