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
var v4 = [10, 20, 30];
var v9 = [1, 2, 2, 3];
var v10 = 0;
while ((v10 < 5)) {
    var v15 = (v10 == 2);
    if (v15) {
        break;
    }
    var v18 = (v10++);
}
var v20 = (v4?.[1]);
console.log(v20);
var v23 = [v4, 40];
console.log(v23);
var v26 = [4];
console.log(v26);
console.log(v9, v10);
