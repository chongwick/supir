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
var v2 = null;
var v16 = [2, 2];
function late(v7, ...v8) {
    var v23 = null;
    var v28 = (v23 < 5);
    if (v28) {
        v23 = (v25) => {
            var v22 = (String(v8) + String(v16));
            return v22;
        };
        var v25 = null;
        var v30 = v23(v25);
    }
    var v22 = 0;
    return v22;
}
var v17 = v16?.Object(late);
console.log(v17);
var v18 = null;
console.log(v18);
v2 = 10;
function inner() {
    return late;
}
console.log(v18);
