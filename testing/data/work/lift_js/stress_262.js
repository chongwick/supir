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
function late(v7, ...v8) {
    function inner() {
        var v10 = (v7 + v2);
        return v10;
        var v27 = null;
        var v28 = null;
        var v4 = late(v28);
        var v26 = [1, v27, (-2147483648), ...v4];
        var v29 = null;
        var v30 = ([v27, v28, ...v29] = v29);
        var v31 = ([v28, v10] = v29);
        console.log(v27, v28, v29);
    }
    var v29 = null;
    var v16 = [1, v29];
    return v16;
}
v2 = null;
console.log((-2147483648));
v2 = 10;
var v17 = (2).map(late);
console.log(v17);
var v28 = null;
var v4 = late(v28);
var v20 = late(...v4);
console.log(v20);
