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
var v3 = ({"k": 1});
var v34 = "b";
switch (v34) {
    case "a":
        console.log("a");
        var v23 = ({});
        var v13 = ("k"?.["k"]);
        var v14 = (v13 != null);
        console.log(v14);
        var v15 = null;
        console.log(0, (-7), [], 1.5, (-0), Infinity, NaN, "none", "caf\xe9 \u2603", v23, v15, false, null);
        var v70 = "A".repeat(65536);
        console.log(v70);
        var v64 = Number.MAX_VALUE;
        var v65 = (-2147483648);
        var v66 = Number.MAX_VALUE;
        var v67 = Number.EPSILON;
        var v68 = (-Infinity);
        var v69 = "";
        var v71 = [];
    default:
        console.log("b");
        break;
        console.log("none");
}
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = "");
console.log(null);
v13 = ("k"?.["k"]);
v14 = (v13 != null);
console.log(v14);
v15 = null;
var v74 = (v3 != null);
var v75 = (Infinity != null);
var v76 = (v74 && v75);
var v77 = (0 != null);
var v17 = (v76 && v77);
console.log(v17);
console.log(5);
console.log("__FILE__");
v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
