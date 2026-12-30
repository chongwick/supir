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
    case "a":
        console.log(Number.MAX_VALUE);
    case "b":
        console.log("b");
        while (true) {
            var v18 = [NaN, 2, NaN];
            var v19 = (typeof v18?.shift === "function" ? v18.shift() : null);
            var v22 = v19;
            if (!v22) {
                break;
            }
            console.log(v19);
        }
        break;
    default:
        console.log("none");
        v18 = [NaN, 2, NaN];
        v19 = null;
        if (v22) {
            v22 = (v19 < 3);
        }
}
