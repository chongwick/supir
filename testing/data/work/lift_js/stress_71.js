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
var v46 = null;
var v22 = 1;
var v38 = [v22, 2, 3, 4];
var v39 = null;
var v40 = null;
var v41 = null;
var v42 = ([v39, v40, ...v41] = v38);
var v3 = ({[v42]: 1});
var v4 = v3;
var v45 = 0;
var v62 = (v45 == v4);
if (v62) {
}
var v53 = (v22 < null);
if (v53) {
    var v56 = (new Error("again"));
    throw v56;
}
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.[1]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v15 = null;
try {
    var v59 = null;
    var v51 = (++v59);
}
catch (__e50) {
    var v69 = __e50;
}
while (((v46 = null) < 3)) {
    continue;
    var v65 = (v46++);
}
console.log("k");
var v19 = (!v9);
console.log(v19);
console.log("__FILE__");
v22 = null;
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
console.log(v45);
