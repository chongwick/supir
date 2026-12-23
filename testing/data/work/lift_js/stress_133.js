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
function f_16() {
    var v15 = null;
    var v17 = async function () {
        return v15;
        console.log("none");
    };
    v15 = [];
    var v22 = f_16();
    console.log(v15);
    var v23 = null;
    switch (v1) {
        default:
            console.log("a");
    }
    console.log(Number.MAX_VALUE);
    v15 = Number.EPSILON;
    return v23;
}
v1 = (-0);
