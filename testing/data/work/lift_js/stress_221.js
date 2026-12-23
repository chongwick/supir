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
v1 = 3;
var v25 = 1;
var v30 = "only here";
console.log(v25, v30);
console.log(v1, v25);
var v13 = null;
var v27 = (v13 > (-5));
if (v27) {
    v25 = 2;
}
else {
    v25 = 4;
    if (v1) {
        v1 = (-0);
        var v6 = "only here";
    }
    v25 = 3;
}
v1 = 4;
