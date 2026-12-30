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
function __missing() {
    return null;
}
function fact_1(v3 = 5) {
    var v5 = (v3 <= 1);
    if (v5) {
        var v6 = 1;
        var v11 = (v3 - 1);
        var v12 = fact_1(v11);
        v6 = (v3 + v12);
        var v45 = ({"k": 1});
        var v46 = v45;
        var v49 = ((v46 ??= [])["zz"] = 2);
        var v51 = (v45?.["zz"]);
        var v52 = v51;
        console.log(v52);
        var v55 = (v45?.["k"]);
        var v56 = (v55 != null);
        console.log(v56);
        var v78 = (v45 != null);
        var v79 = (v46 != null);
        var v80 = (v78 && v79);
        var v81 = (0 != null);
        var v59 = (v80 && v81);
        console.log(v59);
        var v61 = (!v45);
        console.log(v61);
        console.log("__FILE__");
        var v65 = ({});
        console.log(v65);
        var v69 = null;
        console.log(null);
        var v73 = null;
        var a = v45;
var v74 = undefined;
try {
    v74 = eval("break missing;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
        console.log(v74);
    }
    v6 = null;
    function inner_30() {
        var v28 = null;
        var v23 = 10;
        var v31 = (v28 != v23);
        return v31;
    }
    return v6;
    function late(v28, ...v29) {
        var v33 = inner_30();
        return v33;
    }
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
