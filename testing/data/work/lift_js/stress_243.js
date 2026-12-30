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
var v1 = 0;
var v2 = null;
var v12 = v2(2);
console.log(v12);
var v13 = null;
var v41 = null;
var v7 = (v1 < v41);
console.log(v7);
var v17 = ({"k": 1});
var v27 = (v17?.[v7]);
var v28 = (v27 != null);
console.log(v28);
var v29 = null;
if (v29) {
    v2 = (v4) => {
        v1 ??= v4;
        return v1;
        v17 = ({"k": 1});
        var v18 = v17;
        var v21 = ((v18 ??= [])["k"] = v13);
        console.log(2);
        console.log(v28);
        v29 = null;
        console.log(v13);
        var v33 = (!v18);
        console.log(v33);
        console.log("__FILE__");
        var v36 = null;
        var v37 = ({});
        console.log(v37);
        v41 = null;
        console.log(v36);
        v12 = null;
        console.log(v12);
    };
    var v18 = v17;
    var v33 = (!v18);
    var v9 = v2(v33);
}
