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
var v57 = null;
var v3 = ({"k": 1});
var v4 = v3;
var v6 = (-2147483648);
var v7 = ((v6 ??= [])[v6] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v31 = null;
var v13 = (v3?.[v31]);
var v14 = (v13 != null);
console.log(v14);
var v64 = (1 != null);
var v65 = (v4 != null);
var v66 = (v64 && v65);
var v67 = (0 != null);
var v17 = (v66 && v67);
console.log(v17);
console.log(v4);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
console.log(6);
var v36 = null;
var v38 = (v36 <= 1);
if (v38) {
    var v39 = 1;
}
var v56 = 0;
for (; (v56 < (v57 = 6)); v56 = (null + 2)) {
    function fact_34(v36 = 5) {
        var v39 = null;
        return "dyn";
    }
    var v45 = fact_34(v13);
    v39 = (v36 * v45);
    console.log(v56);
}
