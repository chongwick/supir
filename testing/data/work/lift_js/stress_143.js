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
var v23 = null;
var v2 = null;
function late(v7, ...v8) {
    function inner() {
        var v10 = (v7 + v2);
        return v10;
    }
    var v12 = inner();
    return v12;
}
v2 = null;
var v31 = "b";
switch (v31) {
    case "a":
        console.log("a");
        while (((v23 = 0) < inner)) {
            var v22 = 0;
            v22 += v23;
            var v28 = v22;
            var v29 = (v23++);
        }
    case "b":
        console.log("b");
        break;
    default:
        console.log("none");
}
console.log(late);
v2 = 10;
var v17 = (10).map(late);
console.log(v17);
var v20 = late(...late);
console.log(v20);
var v21 = null;
