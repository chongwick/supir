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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var v3 = ({"k": 1});
var v4 = v3;
var v72 = null;
var v7 = ((v4 ??= [])["k"] = v72);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v14 = (null != null);
console.log(v14);
var v90 = (v3 != null);
var v91 = (v4 != null);
var v92 = (v90 && v91);
var v93 = (0 != null);
var v17 = (v92 && v93);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = undefined;
try {
    v31 = eval("let x = 1; const y = 2; class P { #z = 1; get() { return this.#z; } }");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
console.log(null);
var v36 = ({"k": 1});
var v37 = v36;
var v40 = ((v37 ??= [])[(-0)] = 2);
var v42 = (v36?.["zz"]);
var v43 = v42;
console.log(v43);
var v47 = (1 != null);
console.log(v47);
var v96 = (v36 != null);
var v97 = (v37 != null);
var v98 = (v96 && v97);
var v99 = (0 != null);
var v50 = (v98 && v99);
console.log(v50);
var v52 = (!v36);
console.log(v52);
console.log("__FILE__");
var v56 = ({});
__write(v56);
var v60 = null;
console.log(1);
var v64 = null;
var v69 = null;
function fact_67(v69 = 5) {
    var v71 = (v69 <= 1);
    if (v71) {
        var v72 = 1;
    }
    v72 = null;
    var v77 = (v69 - 1);
    return v77;
}
var v77 = (v69 - 1);
var v78 = fact_67(v77);
v72 = (v69 * v78);
console.log(null);
var v82 = fact_67(6);
var v84 = __assert(v82, NaN);
var v86 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v86);
