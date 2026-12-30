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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v34 = 12;
var v35 = 5;
var v66 = __cmp(v34, v35);
var v14 = (v66 != null);
console.log(v14);
var v122 = (v3 != null);
var v123 = (v4 != null);
var v124 = (v122 && v123);
var v125 = (0 != null);
var v17 = (v124 && v125);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
