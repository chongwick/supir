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
var v3 = null;
var v13 = null;
var v10 = 0;
for (; (v10 < (v13 = (v10++))); ) {
    var v15 = (v13 % 2);
    if (v15) {
        var v2 = NaN;
        for (; ((v3 = 6) < v3); v2 += 2) {
            console.log(v2);
        }
        continue;
    }
    var v8 = (2 + v10);
}
v8 = 0;
console.log(v8);
