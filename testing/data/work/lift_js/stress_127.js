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
var v7 = null;
var v1 = "b";
switch (v1) {
    case (v7 = "b"):
        console.log(v7);
        break;
    case "a":
        console.log("a");
        var v6 = null;
    default:
        console.log("none");
        var v14 = null;
}
var v28 = false;
var v16 = null;
v16 = (v18) => {
    var v15 = (v6 + v16);
    var v21 = (v15 > 5);
    if (v21) {
        var v23 = ("a")(v18);
    }
    return v15;
};
console.log(v16);
console.log(v28);
v28 = null;
