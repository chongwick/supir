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
var v2 = (-0);
var v24 = 0;
var v29 = (v24 % 2);
if (v29) {
}
var v38 = [1, 2, 3, 4];
console.log(v38);
v2 = 10;
function late_1(v7, ...v8) {
    function inner() {
        return 1;
    }
    var v12 = inner();
    return v12;
}
var v16 = [1, 2];
var v17 = v16.map(late_1);
console.log(v17);
var v20 = late_1(...v16);
console.log(v20);
