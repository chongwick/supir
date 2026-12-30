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
function __callable(value) {
    return typeof value === "function" ? value : function () { return null; };
}
var v2 = null;
var v1 = null;
var v3 = () => {
    var v20 = null;
    var v4 = v1;
    while (((v20 = 0) < 5)) {
        var v28 = (v20++);
    }
    var v19 = [1, 2, "", 3];
    v4 = (v19 + 5);
    v2 = v4;
    return v4;
};
v1 = 1;
v2 = Infinity;
var v25 = (0 == 2);
if (v25) {
}
var v9 = __callable(1)();
console.log(v9, v1, v2);
