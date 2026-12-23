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
var v1 = null;
var v2 = null;
var v3 = null;
var v10 = ({"a b": 1, "c": 2, "d": 3});
var v11 = ({"a b": v1, ...v3} = v10);
var v17 = [0, 1, 2, 3, 4];
var v18 = ([, , , v2] = v17);
var v20 = JSON;
var v19 = [v1, v2, v3];
var v21 = v20.stringify(v19);
console.log(v21);
