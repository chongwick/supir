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
var v68 = null;
var v3 = ({"k": 1});
var v4 = v3;
var v86 = (0 == 2);
if (v86) {
}
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = ((5)?.["zz"]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v112 = (v3 != null);
var v113 = (v4 != null);
var v114 = (v112 && v113);
var v115 = (0 != null);
var v17 = (v114 && v115);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v30 = null;
var v102 = null;
console.log(v9);
var v33 = null;
var v104 = (v102 - v33);
if (v104) {
    while (((v68 = 0) < 10)) {
        var v67 = (-0);
        v67 += v104;
        var v73 = v67;
        var v74 = (v68++);
    }
}
var v31 = null;
var v36 = ({"k": 1});
var v37 = v36;
var v40 = ((v30 ??= [])["k"] = 2);
x = 010;
var v64 = undefined;
var v43 = v64;
console.log(v43);
v9 = null;
var v101 = (v102) => {
    var v97 = ("dyn" + v102);
};
var v46 = (v36?.["k"]);
var v47 = (v46 != null);
console.log(v47);
var v118 = (v36 != null);
var v119 = (v37 != null);
var v120 = (v118 && v119);
var v121 = (0 != null);
var v50 = (v120 && v121);
console.log(v50);
console.log("dyn");
console.log(3);
var v56 = ({});
console.log(v56);
var v60 = null;
console.log(null);
console.log(null);
