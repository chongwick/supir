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
var v3 = ({[Infinity]: (-2147483648)});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v13 = (v7?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v15 = null;
var v10 = v15;
console.log(v10);
var v50 = (v3 != null);
var v51 = (v4 != null);
var v52 = (v50 && v51);
var v53 = (0 != null);
var v17 = (v52 && v53);
console.log(v17);
console.log(null);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
var v33 = null;
try {
    console.log("done");
    throw "zz";
    var v40 = (typeof "zz"?.getMessage === "function" ? "zz".getMessage() : null);
    console.log(v40);
    var v36 = (new Error("boom"));
    throw v36;
}
catch (__e34) {
    var v55 = __e34;
}
