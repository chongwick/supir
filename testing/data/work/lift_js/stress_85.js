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
        var v22 = 5;
        var v10 = (v22 + v2);
        return v10;
        var v24 = () => {
            return v22;
        };
    }
    var v12 = inner();
    return v12;
}
v2 = null;
var v4 = late(Infinity);
console.log(v4);
var v27 = null;
v2 = 10;
function f() {
    var v22 = 5;
    return v27;
}
console.log(v2);
var v38 = null;
var v16 = [v38, 2];
var v20 = late(...v16);
console.log(v20);
