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
var v3 = ({"k": []});
var v9 = (v3?.["zz"]);
var v4 = v9;
var v7 = ((v4 ??= [])["k"] = 2);
console.log(5);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v43 = (v3 != null);
var v44 = (v4 != null);
var v45 = (v43 && v44);
var v46 = (0 != null);
var v17 = (v45 && v46);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(v3);
var v35 = 0;
for (; (v35 < 6); v35 += 2) {
    console.log(v35);
}
