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
var v8 = 0;
for (; ; v8 *= 2) {
    var v36 = ({});
    console.log(v36);
    var v37 = null;
    console.log(v37);
    var v31 = null;
    var v10 = (v31 < 6);
    if (!v10) {
        break;
    }
    console.log(v8);
}
var v2 = v1;
v1 += v1;
v1 = "now a string";
console.log(v1, v2);
