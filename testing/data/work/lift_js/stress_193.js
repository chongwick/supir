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
var v1 = "b";
switch (v1) {
    case "b":
        console.log("b");
        break;
    default:
        console.log(false);
        var v15 = "A".repeat(65536);
        var v17 = (v15 > 0);
        if (v17) {
            v15 = 2147483647;
            var v20 = "only here";
        }
        else if ((v15 < (-5))) {
        }
        v15 = 3;
        v15 = 4;
        console.log(v15, v20);
        console.log("none");
}
