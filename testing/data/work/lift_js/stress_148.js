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
var v6 = null;
var v5 = null;
var v1 = "world";
v6 = (v8) => {
    v5 += v8;
    return null;
    var v21 = ({[v6]: 1});
    var v22 = v21;
    var v3 = `hello ${v1} x${3}`;
    var v25 = ((v3 ??= [])["k"] = 2);
    console.log(Number.EPSILON);
    console.log([]);
    var v54 = ("zz" != null);
    var v55 = (null != null);
    var v56 = (v54 && v55);
    var v57 = (0 != null);
    var v35 = (v56 && v57);
    console.log(v35);
    var v37 = (!v21);
    console.log(v37);
    console.log("__FILE__");
    var v41 = ({});
    console.log(v41);
    var v45 = null;
    console.log(null);
    var v49 = null;
    console.log(null);
};
var v16 = v6(2);
console.log(v16);
v5 = Infinity;
v6 = null;
console.log(v16);
var v11 = (v5 < 5);
console.log(v11);
if (v11) {
    var v8 = null;
    var v13 = v6(v8);
}
