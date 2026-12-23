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
var v44 = null;
function inner() {
    var v49 = null;
    var v52 = (v49 + v44);
    return v52;
}
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v66 = (v3 != null);
var v67 = (v4 != null);
var v68 = (v66 && v67);
var v69 = (0 != null);
var v17 = (v68 && v69);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log(1);
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
v44 = null;
function late(v49, ...v50) {
    var v54 = inner();
    return v54;
}
var v46 = late(1);
console.log(v46);
v44 = 10;
var v58 = [1, 2];
var v59 = v58.map(late);
console.log(v59);
var v54 = inner();
var v62 = late(...v54);
console.log(v62);
